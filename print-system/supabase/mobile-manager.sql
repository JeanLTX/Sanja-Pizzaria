-- Painel móvel do Jean Print System
-- Acesso do responsável via manual_panel_access + Supabase Auth.
-- Não expõe nem reutiliza o token privado da bridge no navegador.

create schema if not exists print_private;
revoke all on schema print_private from public;
grant usage on schema print_private to anon, authenticated;

create table if not exists public.print_settings (
  establishment_id uuid primary key references public.establishments(id) on delete cascade,
  auto_print boolean not null default false,
  test_mode boolean not null default true,
  print_layout jsonb not null default '{
    "paperWidthMm": 80,
    "columns": 48,
    "fontSizePt": 10,
    "leftMargin": 0,
    "topPadding": 0,
    "bottomPadding": 2,
    "lineSpacing": 0,
    "headerAlignment": "center",
    "showPhone": true,
    "showAddress": true,
    "showRegion": true,
    "showPayment": true,
    "showNotes": true
  }'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.print_settings enable row level security;
revoke all on table public.print_settings from public, anon, authenticated;

create or replace function print_private.normalize_print_layout(p_layout jsonb)
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'paperWidthMm', case when coalesce((p_layout->>'paperWidthMm')::integer, 80) = 58 then 58 else 80 end,
    'columns', greatest(24, least(64, coalesce((p_layout->>'columns')::integer, 48))),
    'fontSizePt', greatest(8, least(16, coalesce((p_layout->>'fontSizePt')::integer, 10))),
    'leftMargin', greatest(0, least(20, coalesce((p_layout->>'leftMargin')::integer, 0))),
    'topPadding', greatest(0, least(20, coalesce((p_layout->>'topPadding')::integer, 0))),
    'bottomPadding', greatest(0, least(10, coalesce((p_layout->>'bottomPadding')::integer, 2))),
    'lineSpacing', greatest(0, least(3, coalesce((p_layout->>'lineSpacing')::integer, 0))),
    'headerAlignment', case when p_layout->>'headerAlignment' in ('left', 'center', 'right') then p_layout->>'headerAlignment' else 'center' end,
    'showPhone', coalesce((p_layout->>'showPhone')::boolean, true),
    'showAddress', coalesce((p_layout->>'showAddress')::boolean, true),
    'showRegion', coalesce((p_layout->>'showRegion')::boolean, true),
    'showPayment', coalesce((p_layout->>'showPayment')::boolean, true),
    'showNotes', coalesce((p_layout->>'showNotes')::boolean, true)
  );
$$;

revoke all on function print_private.normalize_print_layout(jsonb) from public, anon, authenticated;

create or replace function print_private.print_manager_establishment_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select a.establishment_id
  from public.manual_panel_access a
  join public.establishments e on e.id = a.establishment_id and e.active = true
  where a.user_id = auth.uid()
  order by a.created_at
  limit 1;
$$;

revoke all on function print_private.print_manager_establishment_id() from public, anon;
grant execute on function print_private.print_manager_establishment_id() to authenticated;

create or replace function print_private.manager_get_print_overview()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_result jsonb;
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária.';
  end if;

  v_establishment_id := print_private.print_manager_establishment_id();
  if v_establishment_id is null then
    raise exception 'Esta conta não tem acesso ao gerenciamento de impressão.';
  end if;

  select jsonb_build_object(
    'establishmentName', e.name,
    'bridge', (
      select jsonb_build_object(
        'deviceName', b.device_name,
        'status', case
          when b.active = false then 'disabled'
          when b.last_seen_at is null or b.last_seen_at < now() - interval '90 seconds' then 'offline'
          else b.status
        end,
        'lastSeenAt', b.last_seen_at
      )
      from public.bridges b
      where b.establishment_id = e.id
      order by b.last_seen_at desc nulls last
      limit 1
    ),
    'printer', (
      select jsonb_build_object('name', p.name, 'active', p.active)
      from public.printers p
      where p.establishment_id = e.id
      order by p.created_at
      limit 1
    )
  )
  into v_result
  from public.establishments e
  where e.id = v_establishment_id;

  return v_result;
end;
$$;

revoke all on function print_private.manager_get_print_overview() from public, anon;
grant execute on function print_private.manager_get_print_overview() to authenticated;

create or replace function print_private.manager_list_print_jobs(p_limit integer default 60)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_jobs jsonb;
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária.';
  end if;

  v_establishment_id := print_private.print_manager_establishment_id();
  if v_establishment_id is null then
    raise exception 'Esta conta não tem acesso ao gerenciamento de impressão.';
  end if;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.created_at desc), '[]'::jsonb)
  into v_jobs
  from (
    select
      j.id as job_id,
      j.order_id,
      j.printer_id,
      j.copy_number,
      j.status,
      j.attempts,
      j.error_message,
      j.created_at,
      j.printing_at,
      j.printed_at,
      o.order_number,
      o.customer_name,
      o.customer_phone,
      o.order_type,
      o.address,
      o.delivery_region,
      o.delivery_fee,
      o.payment_method,
      o.notes,
      o.subtotal,
      o.total,
      o.status as order_status,
      o.created_at as order_created_at,
      coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', oi.id,
          'product_name', oi.product_name,
          'quantity', oi.quantity,
          'unit_price', oi.unit_price,
          'options', oi.options,
          'notes', oi.notes
        ) order by oi.created_at)
        from public.order_items oi
        where oi.order_id = o.id
      ), '[]'::jsonb) as items
    from public.print_jobs j
    join public.orders o on o.id = j.order_id
    where o.establishment_id = v_establishment_id
    order by j.created_at desc
    limit greatest(1, least(coalesce(p_limit, 60), 100))
  ) x;

  return v_jobs;
end;
$$;

revoke all on function print_private.manager_list_print_jobs(integer) from public, anon;
grant execute on function print_private.manager_list_print_jobs(integer) to authenticated;

create or replace function print_private.manager_request_reprint(p_job_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_order_id uuid;
  v_printer_id uuid;
  v_next_copy integer;
  v_new_job_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária.';
  end if;

  v_establishment_id := print_private.print_manager_establishment_id();
  if v_establishment_id is null then
    raise exception 'Esta conta não tem acesso ao gerenciamento de impressão.';
  end if;

  select o.id, j.printer_id
    into v_order_id, v_printer_id
  from public.print_jobs j
  join public.orders o on o.id = j.order_id
  join public.printers p on p.id = j.printer_id and p.active = true
  join public.bridges b on b.id = p.bridge_id and b.active = true
  where j.id = p_job_id
    and o.establishment_id = v_establishment_id
  for update of o;

  if v_order_id is null or v_printer_id is null then
    raise exception 'Não foi possível localizar uma impressora ativa para este pedido.';
  end if;

  select coalesce(max(copy_number), 0) + 1
    into v_next_copy
  from public.print_jobs
  where order_id = v_order_id and printer_id = v_printer_id;

  insert into public.print_jobs (order_id, printer_id, copy_number, status)
  values (v_order_id, v_printer_id, v_next_copy, 'pending')
  returning id into v_new_job_id;

  return jsonb_build_object(
    'jobId', v_new_job_id,
    'copyNumber', v_next_copy,
    'status', 'pending'
  );
end;
$$;

revoke all on function print_private.manager_request_reprint(uuid) from public, anon;
grant execute on function print_private.manager_request_reprint(uuid) to authenticated;

create or replace function print_private.manager_get_print_settings()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_result jsonb;
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária.';
  end if;

  v_establishment_id := print_private.print_manager_establishment_id();
  if v_establishment_id is null then
    raise exception 'Esta conta não tem acesso ao gerenciamento de impressão.';
  end if;

  select jsonb_build_object(
    'autoPrint', s.auto_print,
    'testMode', s.test_mode,
    'printLayout', s.print_layout,
    'updatedAt', s.updated_at
  )
  into v_result
  from public.print_settings s
  where s.establishment_id = v_establishment_id;

  return v_result;
end;
$$;

revoke all on function print_private.manager_get_print_settings() from public, anon;
grant execute on function print_private.manager_get_print_settings() to authenticated;

create or replace function print_private.manager_save_print_settings(p_settings jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_auto_print boolean;
  v_test_mode boolean;
  v_layout jsonb;
  v_result jsonb;
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária.';
  end if;

  v_establishment_id := print_private.print_manager_establishment_id();
  if v_establishment_id is null then
    raise exception 'Esta conta não tem acesso ao gerenciamento de impressão.';
  end if;

  v_auto_print := coalesce((p_settings->>'autoPrint')::boolean, false);
  v_test_mode := coalesce((p_settings->>'testMode')::boolean, true);
  v_layout := print_private.normalize_print_layout(p_settings->'printLayout');

  insert into public.print_settings (establishment_id, auto_print, test_mode, print_layout, updated_at)
  values (v_establishment_id, v_auto_print, v_test_mode, v_layout, now())
  on conflict (establishment_id) do update
    set auto_print = excluded.auto_print,
        test_mode = excluded.test_mode,
        print_layout = excluded.print_layout,
        updated_at = now()
  returning jsonb_build_object(
    'autoPrint', auto_print,
    'testMode', test_mode,
    'printLayout', print_layout,
    'updatedAt', updated_at
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function print_private.manager_save_print_settings(jsonb) from public, anon;
grant execute on function print_private.manager_save_print_settings(jsonb) to authenticated;

create or replace function print_private.bridge_initialize_print_settings(p_token text, p_settings jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_result jsonb;
begin
  select b.establishment_id into v_establishment_id
  from public.bridges b
  where b.token_hash = encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'::text), 'hex')
    and b.active = true
  limit 1;

  if v_establishment_id is null then
    raise exception 'Bridge inválida ou desativada.';
  end if;

  insert into public.print_settings (establishment_id, auto_print, test_mode, print_layout)
  values (
    v_establishment_id,
    coalesce((p_settings->>'autoPrint')::boolean, false),
    coalesce((p_settings->>'testMode')::boolean, true),
    print_private.normalize_print_layout(p_settings->'printLayout')
  )
  on conflict (establishment_id) do nothing;

  select jsonb_build_object(
    'autoPrint', s.auto_print,
    'testMode', s.test_mode,
    'printLayout', s.print_layout,
    'updatedAt', s.updated_at
  ) into v_result
  from public.print_settings s
  where s.establishment_id = v_establishment_id;

  return v_result;
end;
$$;

create or replace function print_private.bridge_get_print_settings(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_result jsonb;
begin
  select b.establishment_id into v_establishment_id
  from public.bridges b
  where b.token_hash = encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'::text), 'hex')
    and b.active = true
  limit 1;

  if v_establishment_id is null then
    raise exception 'Bridge inválida ou desativada.';
  end if;

  select jsonb_build_object(
    'autoPrint', s.auto_print,
    'testMode', s.test_mode,
    'printLayout', s.print_layout,
    'updatedAt', s.updated_at
  ) into v_result
  from public.print_settings s
  where s.establishment_id = v_establishment_id;

  return v_result;
end;
$$;

create or replace function print_private.bridge_save_print_settings(p_token text, p_settings jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_establishment_id uuid;
  v_result jsonb;
begin
  select b.establishment_id into v_establishment_id
  from public.bridges b
  where b.token_hash = encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'::text), 'hex')
    and b.active = true
  limit 1;

  if v_establishment_id is null then
    raise exception 'Bridge inválida ou desativada.';
  end if;

  insert into public.print_settings (establishment_id, auto_print, test_mode, print_layout, updated_at)
  values (
    v_establishment_id,
    coalesce((p_settings->>'autoPrint')::boolean, false),
    coalesce((p_settings->>'testMode')::boolean, true),
    print_private.normalize_print_layout(p_settings->'printLayout'),
    now()
  )
  on conflict (establishment_id) do update
    set auto_print = excluded.auto_print,
        test_mode = excluded.test_mode,
        print_layout = excluded.print_layout,
        updated_at = now()
  returning jsonb_build_object(
    'autoPrint', auto_print,
    'testMode', test_mode,
    'printLayout', print_layout,
    'updatedAt', updated_at
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function print_private.bridge_initialize_print_settings(text, jsonb) from public, anon, authenticated;
revoke all on function print_private.bridge_get_print_settings(text) from public, anon, authenticated;
revoke all on function print_private.bridge_save_print_settings(text, jsonb) from public, anon, authenticated;
grant execute on function print_private.bridge_initialize_print_settings(text, jsonb) to anon;
grant execute on function print_private.bridge_get_print_settings(text) to anon;
grant execute on function print_private.bridge_save_print_settings(text, jsonb) to anon;

-- Wrappers públicos SECURITY INVOKER: o código privilegiado fica no schema não exposto.
create or replace function public.manager_get_print_overview()
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.manager_get_print_overview(); $$;

create or replace function public.manager_list_print_jobs(p_limit integer default 60)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.manager_list_print_jobs(p_limit); $$;

create or replace function public.manager_request_reprint(p_job_id uuid)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.manager_request_reprint(p_job_id); $$;

create or replace function public.manager_get_print_settings()
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.manager_get_print_settings(); $$;

create or replace function public.manager_save_print_settings(p_settings jsonb)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.manager_save_print_settings(p_settings); $$;

create or replace function public.bridge_initialize_print_settings(p_token text, p_settings jsonb)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.bridge_initialize_print_settings(p_token, p_settings); $$;

create or replace function public.bridge_get_print_settings(p_token text)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.bridge_get_print_settings(p_token); $$;

create or replace function public.bridge_save_print_settings(p_token text, p_settings jsonb)
returns jsonb
language sql
security invoker
set search_path = ''
as $$ select print_private.bridge_save_print_settings(p_token, p_settings); $$;

revoke all on function public.manager_get_print_overview() from public, anon;
revoke all on function public.manager_list_print_jobs(integer) from public, anon;
revoke all on function public.manager_request_reprint(uuid) from public, anon;
revoke all on function public.manager_get_print_settings() from public, anon;
revoke all on function public.manager_save_print_settings(jsonb) from public, anon;
grant execute on function public.manager_get_print_overview() to authenticated;
grant execute on function public.manager_list_print_jobs(integer) to authenticated;
grant execute on function public.manager_request_reprint(uuid) to authenticated;
grant execute on function public.manager_get_print_settings() to authenticated;
grant execute on function public.manager_save_print_settings(jsonb) to authenticated;

revoke all on function public.bridge_initialize_print_settings(text, jsonb) from public, authenticated;
revoke all on function public.bridge_get_print_settings(text) from public, authenticated;
revoke all on function public.bridge_save_print_settings(text, jsonb) from public, authenticated;
grant execute on function public.bridge_initialize_print_settings(text, jsonb) to anon;
grant execute on function public.bridge_get_print_settings(text) to anon;
grant execute on function public.bridge_save_print_settings(text, jsonb) to anon;