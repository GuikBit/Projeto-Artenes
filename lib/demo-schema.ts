import { z } from "zod"

export const segmentOptions = ["Consórcio", "Clínica ou saúde", "Banco ou financeira", "Investimentos", "Cobrança", "Varejo ou e-commerce", "Educação", "Outro"] as const
export const teamOptions = ["1 a 5", "6 a 15", "16 a 50", "Mais de 50"] as const
export const interestOptions = ["Discador", "URA", "WhatsApp", "Redes sociais", "Webchat", "Bots"] as const

export const demoSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome."),
  email: z.string().trim().email("Informe um e-mail válido, como nome@empresa.com.br."),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe o telefone com DDD."),
  company: z.string().trim().min(2, "Informe o nome da empresa."),
  segment: z.enum(segmentOptions, { message: "Escolha o segmento da empresa." }),
  team: z.enum(teamOptions, { message: "Escolha o tamanho da equipe." }),
  interests: z.array(z.enum(interestOptions)).default([]),
})

export type DemoInput = z.input<typeof demoSchema>
