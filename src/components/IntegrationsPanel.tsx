import { Mail, Cloud, MessageSquare } from "lucide-react";
import { IntegrationForm } from "@/components/forms/IntegrationForm";

const integrations = [
  {
    label: "Gmail",
    description: "Auto-forward attachments to ProofPack.",
    icon: <Mail className="h-5 w-5" />,
    placeholder: "Gmail API key",
  },
  {
    label: "Google Drive",
    description: "Sync folders or drag-and-drop documents.",
    icon: <Cloud className="h-5 w-5" />,
    placeholder: "Drive OAuth token",
  },
  {
    label: "WhatsApp",
    description: "Upload by sending messages to ProofPack Bot.",
    icon: <MessageSquare className="h-5 w-5" />,
    placeholder: "WhatsApp webhook secret",
  },
] as const;

export function IntegrationsPanel() {
  const connectIntegration = async (values: { apiKey: string }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Connected with", values.apiKey);
  };

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      <div className="mb-6 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Integrations</p>
        <h2 className="text-xl font-semibold text-foreground">Connect your ecosystem</h2>
        <p className="text-sm text-muted-foreground">
          Pull documents from inboxes and drives or send via WhatsApp.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {integrations.map((integration) => (
          <IntegrationForm
            key={integration.label}
            label={integration.label}
            description={integration.description}
            icon={integration.icon}
            placeholder={integration.placeholder}
            onConnect={connectIntegration}
          />
        ))}
      </div>
    </section>
  );
}
