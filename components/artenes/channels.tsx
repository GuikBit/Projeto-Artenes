import { FaFacebookMessenger, FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa"
import { MessagesSquare, Phone } from "lucide-react"
import type { ComponentType } from "react"

export type ChannelId = "phone" | "whatsapp" | "instagram" | "facebook" | "telegram" | "webchat"

export const channels: Record<ChannelId, { label: string; color: string; Icon: ComponentType<{ className?: string; style?: React.CSSProperties }> }> = {
  phone: { label: "Telefone", color: "#8B5CF6", Icon: Phone },
  whatsapp: { label: "WhatsApp", color: "#25D366", Icon: FaWhatsapp },
  instagram: { label: "Instagram", color: "#E4405F", Icon: FaInstagram },
  facebook: { label: "Messenger", color: "#1877F2", Icon: FaFacebookMessenger },
  telegram: { label: "Telegram", color: "#26A5E4", Icon: FaTelegram },
  webchat: { label: "Webchat", color: "#6b8cff", Icon: MessagesSquare },
}

export const channelOrder: ChannelId[] = ["phone", "whatsapp", "instagram", "facebook", "telegram", "webchat"]

export function ChannelBadge({ id, size = "md" }: { id: ChannelId; size?: "sm" | "md" | "lg" }) {
  const { Icon, color, label } = channels[id]
  const box = size === "sm" ? "h-6 w-6 rounded-md" : size === "lg" ? "h-11 w-11 rounded-xl" : "h-8 w-8 rounded-lg"
  const icon = size === "sm" ? "h-3.5 w-3.5" : size === "lg" ? "h-5 w-5" : "h-4 w-4"
  return (
    <span
      title={label}
      className={`inline-flex shrink-0 items-center justify-center border ${box}`}
      style={{ backgroundColor: `${color}1f`, borderColor: `${color}4d`, color }}
    >
      <Icon className={icon} />
    </span>
  )
}
