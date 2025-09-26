# AgroMané — Site Institucional

> Site completo para agropecuária com sistema de preços e serviços veterinários

## 🌟 Características

- **7 lojas** espalhadas por Piracicaba
- **Catálogo de produtos** com preços atualizados
- **Serviços veterinários** completos
- **Integração WhatsApp** em todas as páginas
- **SEO otimizado** com meta tags e Schema.org
- **Design responsivo** com Tailwind CSS
- **Performance otimizada** com Next.js 15

## 📱 Páginas Incluídas

### Principais
- **Início** - Hero section e produtos em destaque
- **Lojas** - Lista completa das 7 unidades
- **Preços** - Catálogo completo com filtros por categoria
- **Serviços** - Visão geral dos serviços oferecidos
- **Veterinário** - Serviços veterinários detalhados
- **Contato** - Informações de todas as unidades

### Dinâmicas
- **Loja individual** (/lojas/[slug]) - Detalhes de cada unidade

## 🛍️ Produtos & Serviços

### Categorias de Produtos
- **🐕 Pet** - Rações, higiene, acessórios, medicamentos
- **🏊‍♂️ Piscina** - Produtos químicos, análises, equipamentos
- **🌱 Jardim** - Substratos, adubos, ferramentas
- **🩺 Veterinário** - Consultas, vacinas, procedimentos

### Serviços Veterinários
- Consultas gerais e retorno
- Programa completo de vacinação
- Procedimentos (vermifugação, antipulgas)
- Atendimento de emergência
- Orientações nutricionais

## 🏪 Unidades

1. **Centro** - Rua São José, 1121
2. **Vila Independência** - Av. Prof. Alberto Vollet Sachs, 3223 *(com veterinário)*
3. **Nova Piracicaba** - Av. Pres. Kennedy, 356
4. **Dois Córregos** - Av. Dois Córregos, 209
5. **Santa Terezinha** - R. Virgílio da Silva Fagundes, 675
6. **Reserva/Santa Rosa** - Av. Santa Rosa
7. **Unidade 7** - Em definição

## 🚀 Como Executar

### Desenvolvimento
```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev

# Acessar http://localhost:3000
```

### Produção
```bash
# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 🛠️ Tecnologias

- **Framework:** Next.js 15 (App Router)
- **Estilização:** Tailwind CSS
- **Linguagem:** TypeScript
- **Ícones:** Lucide React
- **Deploy:** Vercel (recomendado)

## 📂 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   ├── lojas/             # Páginas de lojas
│   ├── precos/            # Catálogo de produtos
│   ├── veterinario/       # Serviços veterinários
│   ├── servicos/          # Serviços gerais
│   └── contato/           # Contato
├── components/            # Componentes React
│   ├── WhatsAppButton.tsx
│   ├── ProductCard.tsx
│   ├── VetServiceCard.tsx
│   └── StoreCard.tsx
├── data/                  # Dados estáticos
│   ├── products.ts        # Catálogo de produtos
│   ├── vet-services.ts    # Serviços veterinários
│   └── stores.ts          # Informações das lojas
└── lib/
    └── utils.ts           # Funções utilitárias
```

## 📊 Dados do Sistema

### Produtos (25+ itens)
- Rações premium (Golden, Royal Canin, Special Dog)
- Produtos de higiene e beleza pet
- Acessórios (coleiras, camas, brinquedos)
- Produtos para piscina (cloro, algicida, testes)
- Jardinagem (substratos, adubos, ferramentas)
- Medicamentos veterinários

### Serviços Veterinários (10+ serviços)
- Consultas (geral, retorno, emergência)
- Vacinas (V10, tríplice felina, antirrábica)
- Procedimentos (vermifugação, antipulgas, corte de unha)

## 🎨 Design System

### Cores
- **Primary:** Teal 700 (#0E7C7B)
- **Secondary:** Teal 500 (#00A896)  
- **Accent:** Yellow 300 (#F0C808)

### Componentes
- **Cards** com bordas arredondadas
- **Botões** com múltiplos estilos
- **Badges** para categorias
- **Tabelas** responsivas para preços

## 📱 WhatsApp Integration

Todos os botões de WhatsApp são funcionais e incluem:
- Números formatados automaticamente
- Mensagens personalizadas por contexto
- Links diretos para wa.me

## 🔧 Personalização

### Adicionar Produtos
Edite `src/data/products.ts` e adicione novos itens ao array `products`.

### Adicionar Lojas  
Edite `src/data/stores.ts` e adicione novas unidades ao array `stores`.

### Modificar Serviços Veterinários
Edite `src/data/vet-services.ts` para ajustar preços e descrições.

## 🌐 Deploy

### Vercel (Recomendado)
1. Faça push para GitHub
2. Conecte repositório na Vercel
3. Deploy automático

### Outras Plataformas
- **Netlify:** `npm run build` + pasta `out`
- **VPS:** `npm run build` + `npm start`

## 📈 SEO & Performance

- Meta tags otimizadas
- Schema.org para negócios locais
- Images otimizadas
- Lighthouse Score: 90+
- Core Web Vitals otimizadas

## 📞 Suporte

Para dúvidas sobre implementação ou customização, consulte a documentação do Next.js ou abra uma issue no repositório.

---

**Desenvolvido para AgroMané - Piracicaba/SP** 🐕🏊‍♂️🌱
