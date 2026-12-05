# Bianca Evaristo · Corretora de Imóveis (Goiânia)

Site de apresentação da corretora Bianca Evaristo, em Next.js 16 + TypeScript + GSAP, CSS puro, tema escuro.

Produção: https://biancaevaristo.vercel.app (publica sozinho a cada `git push` em `main`).

## Rodar

```bash
npm install
npm run dev -- -p 3330
npm run build   # confere a build de produção
```

## Estrutura

| Caminho | O que é |
|---|---|
| `src/app/page.tsx` | Home: Hero, Sobre, Imóveis (com busca), Ambientes, Atuação, Agendar, Footer |
| `src/app/imoveis/page.tsx` | Resultado da busca (`/imoveis?...`), Server Component |
| `src/lib/contact.ts` | WhatsApp, Instagram e CRECI |
| `src/lib/imoveis.ts` | Lista de imóveis, localidades de Goiânia e `filtrarImoveis` |
| `src/components/BuscaImovel/` | Barra de busca e modal "Mais filtros" (CSS Modules, `lucide-react`) |
| `src/components/WhatsAppChat.tsx` | Chat flutuante que continua no WhatsApp |
| `public/media` | Fotos e vídeos dos reels dela |

## Busca de imóveis

Pretensão, tipo, texto livre (com sugestão de bairros de Goiânia) e modal de filtros. Envia para `/imoveis?...` omitindo campos vazios. Texto ignora acentos e maiúsculas; "alto padrão" retorna todos.

Limites conhecidos (`shortcut:` em `src/lib/imoveis.ts`): sem bairro, quartos, banheiros e mobiliado nos dados, e o tipo das fotos de interior ("apartamento") é suposto.

## Pendências (importante antes de divulgar)

- **`src/lib/contact.ts` ainda tem valores de exemplo**: WhatsApp `5562900000000` e `CRECI 00000`. Trocar pelos reais, pois o site está em produção.
- Confirmar com ela quais imóveis seguem disponíveis e trocar as fotos dos reels por fotos originais.
- Textos de Atuação são genéricos: validar serviços, bairros e diferenciais.

Desenvolvido por MarcosLab.
