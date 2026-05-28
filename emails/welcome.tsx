import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from '@react-email/components';

export interface WelcomeEmailProps {
  name: string;
}

export function WelcomeEmail({ name }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to Acme, {name}.</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>Hey {name},</Heading>
          <Text style={text}>
            Welcome to Acme. This email was sent from a Next.js API route using the Posthawk SDK and a
            React Email template — the entire pipeline from the click in your form to the message in
            your inbox is in this one project.
          </Text>
          <Section style={{ textAlign: 'center', marginTop: 32 }}>
            <Button href="https://posthawk.dev" style={button}>
              Read the docs
            </Button>
          </Section>
          <Text style={footer}>
            Powered by Posthawk. To stop receiving these, reply with &quot;unsubscribe&quot;.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export default WelcomeEmail;

const body = { background: '#f6f6f6', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' };
const container = { background: '#ffffff', padding: '32px', maxWidth: 540, margin: '40px auto', borderRadius: 8 };
const heading = { fontSize: 24, fontWeight: 700, color: '#121212', margin: '0 0 16px' };
const text = { fontSize: 14, lineHeight: 1.7, color: '#555' };
const button = {
  background: '#8262ff',
  color: '#ffffff',
  padding: '10px 20px',
  borderRadius: 6,
  textDecoration: 'none',
  fontSize: 14,
  fontWeight: 600,
};
const footer = { fontSize: 12, color: '#999', marginTop: 32, textAlign: 'center' as const };
