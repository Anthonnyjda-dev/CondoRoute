# Propósito e origem

## O problema

O endereço ou a coordenada de uma casa pode identificar o destino sem explicar como chegar até ele dentro de um condomínio. Aplicativos de mapas nem sempre conhecem as ruas, entradas e caminhos internos. Isso dificulta a orientação prestada pela portaria e o trabalho do entregador.

## Por que estamos fazendo o CondoRoute

Queremos facilitar o cadastro e o compartilhamento das informações necessárias para uma entrega: condomínio, portaria, quadra, casa, referências e coordenadas. A equipe cadastra o destino e gera um QR Code; o entregador abre uma página no celular com essas informações e opções de mapa.

A interface web surgiu para que o cadastro e a consulta não dependessem do terminal. A exploração inicial passou por Python, MySQL e geração de QR Code pelo terminal; a base atual usa FastAPI e páginas HTML.

## Pessoas envolvidas no uso

- Superadmin: visão global e administração dos condomínios.
- Administrador: gestão dos dados e usuários conforme as permissões de seu condomínio.
- Porteiro: consulta de residências e emissão ou revogação de links do seu condomínio.
- Entregador: consulta do destino por link público, sem conta administrativa.

## Alcance atual e ambição

O projeto pretende atender vários condomínios. A versão atual é um sistema em desenvolvimento; a operação comercial como SaaS e a prontidão para produção ainda não estão demonstradas.

O Condomínio Zilda é uma possibilidade de piloto, sem confirmação de implantação nesta conversa. Há uma coordenada de referência no README principal, ainda sujeita a confirmação em campo. Ela não deve gerar um cadastro automático.

## O que constitui uma rota

Uma coordenada identifica um ponto. Um percurso exige dados reais do caminho. A presença de pontos no banco, ou de uma marcação de verificado, não comprova por si só uma validação em campo. Exibir uma geometria não equivale a calcular trajetos nem a oferecer navegação por voz.

Não foram definidos nesta conversa modelo de cobrança, prazo de lançamento ou metas quantitativas de sucesso do piloto.
