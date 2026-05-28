import { Posthawk } from 'posthawk';
import { WelcomeEmail } from '@/emails/welcome';

// Uncomment the next line to pin this route to the Edge runtime. Posthawk's
// SDK is fetch-based with zero Node-only dependencies, so it works in both
// runtimes — pick whichever fits your latency / cost target.
// export const runtime = 'edge';

const posthawk = new Posthawk(process.env.POSTHAWK_API_KEY!);

export async function POST(req: Request) {
  const { email, name } = (await req.json()) as { email?: string; name?: string };

  if (!email || !name) {
    return Response.json(
      { error: { name: 'validation_error', message: 'Both `email` and `name` are required.' } },
      { status: 400 },
    );
  }

  const { data, error } = await posthawk.emails.send({
    from: process.env.POSTHAWK_FROM_EMAIL!,
    to: email,
    subject: `Welcome, ${name}!`,
    react: <WelcomeEmail name={name} />,
  });

  if (error) {
    // Posthawk returns the Resend-style envelope { name, message, requestId, ... }.
    // Surface it to the client for visibility; in production you'd probably
    // log `error.requestId` server-side and return a generic message.
    return Response.json({ error }, { status: 400 });
  }

  return Response.json({ id: data!.id });
}
