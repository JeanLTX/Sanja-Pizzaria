# Impressão — PWA da Sanja

Painel móvel para o responsável pela Sanja Pizzaria. A aplicação é servida em /impressao/ pelo mesmo deploy estático do cardápio.

## Recursos

- Fila e histórico dos últimos trabalhos de impressão.
- Solicitação segura de reimpressão, adicionando uma nova tarefa pendente.
- Estado do computador/bridge e da impressora cadastrada.
- Configuração remota do formato da etiqueta.
- Preferências de impressão automática e modo de simulação.
- Instalação como PWA no iPhone.

## Publicação e ativação

1. Execute print-system/supabase/mobile-manager.sql no SQL Editor do projeto Supabase.
2. Confirme que a conta usada pelo responsável possui acesso à Sanja em public.manual_panel_access. O PWA reutiliza a autenticação do painel de atendimento (usuário sanja).
3. Publique o projeto Sanja Pizzaria no Netlify. A rota será https://sanjapizzaria.com.br/impressao/.
4. No iPhone, abra a rota pelo Safari, toque em Compartilhar e escolha **Adicionar à Tela de Início**.
5. Atualize/reinstale o aplicativo Impressão do Windows para a versão 0.5.0, que contém a sincronização de preferências remotas. A bridge inicializa as preferências com a configuração local atual e depois sincroniza alterações feitas pelo PWA.

## Segurança e limites

- A PWA usa somente a Publishable Key do Supabase e a sessão autenticada do responsável.
- O token privado da bridge nunca é enviado ao navegador.
- O acesso às RPCs de gerenciamento é validado por manual_panel_access.
- O service worker armazena somente o shell estático. Pedidos, clientes e configurações não são armazenados para leitura offline.
- Reimpressões entram como tarefas pendentes. A impressão física depende de uma bridge ativa e conectada.
- A seleção da impressora e o envio físico continuam sob responsabilidade do computador Windows; esta PWA não imprime diretamente por Bluetooth ou AirPrint.
- As configurações remotas são sincronizadas pela bridge em intervalos curtos. Se o computador estiver offline, as alterações ficam salvas no Supabase e serão aplicadas quando ele voltar.
