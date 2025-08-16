-- Landing Page Me Poupe! - Initial Schema
-- Creates all necessary tables for the landing page

-- Leads Table
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    source VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for leads
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_leads_source ON leads(source);

-- Purchases Table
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

-- Create indexes for purchases
CREATE INDEX idx_purchases_lead_id ON purchases(lead_id);
CREATE INDEX idx_purchases_status ON purchases(status);
CREATE INDEX idx_purchases_created_at ON purchases(created_at DESC);

-- Testimonials Table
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

-- Create index for testimonials
CREATE INDEX idx_testimonials_active_order ON testimonials(is_active, order_position);

-- FAQ Table
CREATE TABLE faq (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question VARCHAR(200) NOT NULL,
    answer TEXT NOT NULL,
    order_position INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for FAQ
CREATE INDEX idx_faq_active_order ON faq(is_active, order_position);

-- Grant permissions to anon and authenticated roles
GRANT SELECT, INSERT ON leads TO anon;
GRANT ALL PRIVILEGES ON leads TO authenticated;

GRANT SELECT, INSERT, UPDATE ON purchases TO anon;
GRANT ALL PRIVILEGES ON purchases TO authenticated;

GRANT SELECT ON testimonials TO anon;
GRANT ALL PRIVILEGES ON testimonials TO authenticated;

GRANT SELECT ON faq TO anon;
GRANT ALL PRIVILEGES ON faq TO authenticated;

-- Insert initial testimonials data
INSERT INTO testimonials (name, content, order_position) VALUES
('Maria Silva', 'Incrível! Em 30 dias já consegui organizar minhas finanças e economizar R$ 500. O método é simples e funciona!', 1),
('João Santos', 'Estava endividado e sem esperança. Hoje tenho uma reserva de emergência e invisto todo mês. Mudou minha vida!', 2),
('Ana Costa', 'Nunca pensei que conseguiria investir. Agora entendo tudo e já tenho minha carteira diversificada. Recomendo!', 3);

-- Insert initial FAQ data
INSERT INTO faq (question, answer, order_position) VALUES
('Quanto tempo tenho para ver resultados?', 'A maioria dos nossos alunos vê os primeiros resultados em 7 dias. Em 30 dias, você já terá uma transformação completa na sua relação com o dinheiro.', 1),
('E se eu não conseguir aplicar o método?', 'Temos uma garantia de 30 dias. Se você não ficar satisfeito, devolvemos 100% do seu dinheiro, sem perguntas.', 2),
('Preciso ter muito dinheiro para começar?', 'Não! O método funciona mesmo se você está no vermelho. Vamos te ensinar a organizar o que você tem e criar estratégias para qualquer situação financeira.', 3),
('Quanto tempo por dia preciso dedicar?', 'Apenas 15 minutos por dia são suficientes. O método foi criado para pessoas ocupadas que querem resultados práticos.', 4),
('Já tentei outros cursos e não funcionou. Este é diferente?', 'Sim! Nosso método é baseado em ações práticas, não teoria. Você vai aplicar desde o primeiro dia e ver resultados reais.', 5);