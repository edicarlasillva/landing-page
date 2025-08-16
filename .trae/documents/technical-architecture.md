# Arquitetura Técnica - Landing Page Me Poupe!

## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Supabase SDK]
    C --> D[Supabase Service]
    B --> E[Payment Gateway API]
    B --> F[Video/Media CDN]

    subgraph "Frontend Layer"
        B
    end

    subgraph "Service Layer (Provided by Supabase)"
        D
    end

    subgraph "External Services"
        E
        F
    end
```

## 2. Technology Description

* Frontend: React\@18 + TailwindCSS\@3 + Vite + Framer Motion

* Backend: Supabase (Authentication, Database, Storage)

* Payment: Stripe ou PagSeguro/PagBank

* Media: Cloudinary ou AWS S3 para vídeos e imagens

* Analytics: Google Analytics 4

* Deploy: Vercel ou Netlify

## 3. Route definitions

| Route                 | Purpose                                              |
| --------------------- | ---------------------------------------------------- |
| /                     | Landing page principal com todas as seções de vendas |
| /obrigado             | Página de agradecimento pós-compra                   |
| /politica-privacidade | Política de privacidade                              |
| /termos-uso           | Termos de uso                                        |
| /suporte              | Página de suporte ao cliente                         |

## 4. API definitions

### 4.1 Core API

**Lead Capture**

```
POST /api/leads
```

Request:

| Param Name | Param Type | isRequired | Description           |
| ---------- | ---------- | ---------- | --------------------- |
| email      | string     | true       | Email do visitante    |
| name       | string     | true       | Nome do visitante     |
| phone      | string     | false      | Telefone para contato |
| source     | string     | false      | Origem do tráfego     |

Response:

| Param Name | Param Type | Description         |
| ---------- | ---------- | ------------------- |
| success    | boolean    | Status da operação  |
| message    | string     | Mensagem de retorno |

**Purchase Intent**

```
POST /api/purchase
```

Request:

| Param Name      | Param Type | isRequired | Description         |
| --------------- | ---------- | ---------- | ------------------- |
| email           | string     | true       | Email do comprador  |
| name            | string     | true       | Nome completo       |
| product\_id     | string     | true       | ID do produto       |
| payment\_method | string     | true       | Método de pagamento |

Response:

| Param Name   | Param Type | Description                  |
| ------------ | ---------- | ---------------------------- |
| payment\_url | string     | URL para finalizar pagamento |
| order\_id    | string     | ID do pedido                 |

## 5. Server architecture diagram

```mermaid
graph TD
    A[Client / Frontend] --> B[React Components]
    B --> C[Supabase Client]
    C --> D[Supabase Database]
    C --> E[Supabase Auth]
    B --> F[Payment Service]
    B --> G[Analytics Service]

    subgraph Frontend
        B
        C
    end

    subgraph Supabase Backend
        D
        E
    end

    subgraph External Services
        F
        G
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    LEADS ||--o{ PURCHASES : converts_to
    LEADS {
        uuid id PK
        string email
        string name
        string phone
        string source
        timestamp created_at
    }
    PURCHASES {
        uuid id PK
        uuid lead_id FK
        string product_id
        decimal amount
        string status
        string payment_method
        timestamp created_at
    }
    TESTIMONIALS {
        uuid id PK
        string name
        string content
        string image_url
        string video_url
        boolean is_active
        integer order_position
    }
    FAQ {
        uuid id PK
        string question
        text answer
        integer order_position
        boolean is_active
    }
```

### 6.2 Data Definition Language

**Leads Table**

```sql
-- create table
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    source VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_leads_source ON leads(source);

-- permissions
GRANT SELECT, INSERT ON leads TO anon;
GRANT ALL PRIVILEGES ON leads TO authenticated;
```

**Purchases Table**

```sql
-- create table
CREATE TABLE purchases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES leads(id),
    product_id VARCHAR(50) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    payment_method VARCHAR(50),
    payment_id VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_purchases_lead_id ON purchases(lead_id);
CREATE INDEX idx_purchases_status ON purchases(status);
CREATE INDEX idx_purchases_created_at ON purchases(created_at DESC);

-- permissions
GRANT SELECT, INSERT, UPDATE ON purchases TO anon;
GRANT ALL PRIVILEGES ON purchases TO authenticated;
```

**Testimonials Table**

```sql
-- create table
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    image_url VARCHAR(500),
    video_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    order_position INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_testimonials_active_order ON testimonials(is_active, order_position);

-- permissions
GRANT SELECT ON testimonials TO anon;
GRANT ALL PRIVILEGES ON testimonials TO authenticated;

-- init data
INSERT INTO testimonials (name, content, order_position) VALUES
('Maria Silva', 'Incrível! Em 30 dias já consegui organizar minhas finanças e economizar R$ 500. O método é simples e funciona!', 1),
('João Santos', 'Estava endividado e sem esperança. Hoje tenho uma reserva de emergência e invisto todo mês. Mudou minha vida!', 2),
('Ana Costa', 'Nunca pensei que conseguiria investir. Agora entendo tudo e já tenho minha carteira diversificada. Recomendo!', 3);
```

**FAQ Table**

```sql
-- create table
CREATE TABLE faq (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question VARCHAR(200) NOT NULL,
    answer TEXT NOT NULL,
    order_position INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_faq_active_order ON faq(is_active, order_position);

-- permissions
GRANT SELECT ON faq TO anon;
GRANT ALL PRIVILEGES ON faq TO authenticated;

-- init data
INSERT INTO faq (question, answer, order_position) VALUES
('Quanto tempo tenho para ver resultados?', 'A maioria dos nossos alunos vê os primeiros resultados em 7 dias. Em 30 dias, você já terá uma transformação completa na sua relação com o dinheiro.', 1),
('E se eu não conseguir aplicar o método?', 'Temos uma garantia de 30 dias. Se você não ficar satisfeito, devolvemos 100% do seu dinheiro, sem perguntas.', 2),
('Preciso ter muito dinheiro para começar?', 'Não! O método funciona mesmo se você está no vermelho. Vamos te ensinar a organizar o que você tem e criar estratégias para qualquer situação financeira.', 3),
('Quanto tempo por dia preciso dedicar?', 'Apenas 15 minutos por dia são suficientes. O método foi criado para pessoas ocupadas que querem resultados práticos.', 4),
('Já tentei outros cursos e não funcionou. Este é diferente?', 'Sim! Nosso método é baseado em ações práticas, não teoria. Você vai aplicar desde o primeiro dia e ver resultados reais.', 5);
```

