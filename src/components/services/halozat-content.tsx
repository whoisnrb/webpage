"use client"

import { NetworkHero } from "@/components/sections/network-hero"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { Lock, Network, Shield, Wifi, CheckCircle2, ArrowRight, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { FadeIn } from "@/components/ui/motion-wrapper"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { CheckoutButton } from "@/components/checkout-button"
import { useCurrency } from "@/components/currency-provider"
import { formatPrice } from "@/lib/currency"

export function HalozatContent() {
    const t = useTranslations("Services.Network")
    const tServices = useTranslations("ServicesPage")
    const { currency, rates } = useCurrency()

    const getPriceString = (amount: number) => {
        const val = amount / (rates['HUF'] || 1) * (rates[currency] || 1)
        return formatPrice(val, currency)
    }

    const services = [
        {
            icon: Lock,
            title: t("services.vpn.title"),
            desc: t("services.vpn.desc"),
            features: [0, 1, 2, 3].map(i => t(`services.vpn.features.${i}`))
        },
        {
            icon: Network,
            title: t("services.vlan.title"),
            desc: t("services.vlan.desc"),
            features: [0, 1, 2, 3].map(i => t(`services.vlan.features.${i}`))
        },
        {
            icon: Shield,
            title: t("services.firewall.title"),
            desc: t("services.firewall.desc"),
            features: [0, 1, 2, 3].map(i => t(`services.firewall.features.${i}`))
        },
        {
            icon: Wifi,
            title: t("services.wifi.title"),
            desc: t("services.wifi.desc"),
            features: [0, 1, 2, 3].map(i => t(`services.wifi.features.${i}`))
        }
    ]

    const plans = [
        {
            name: t("plans.0.name"),
            badge: t("plans.0.badge"),
            desc: t("plans.0.desc"),
            price: 45000,
            sub: t("plans.0.sub"),
            features: [0, 1, 2, 3, 4, 5].map(i => t(`plans.${0}.features.${i}`)),
            ideal: t("plans.0.ideal"),
            popular: false,
            color: "cyan"
        },
        {
            name: t("plans.1.name"),
            badge: t("plans.1.badge"),
            desc: t("plans.1.desc"),
            price: 120000,
            sub: t("plans.1.sub"),
            features: [0, 1, 2, 3, 4, 5].map(i => t(`plans.${1}.features.${i}`)),
            ideal: t("plans.1.ideal"),
            popular: true,
            color: "primary"
        },
        {
            name: t("plans.2.name"),
            badge: t("plans.2.badge"),
            desc: t("plans.2.desc"),
            price: 75000,
            sub: t("plans.2.sub"),
            features: [0, 1, 2, 3, 4, 5].map(i => t(`plans.${2}.features.${i}`)),
            ideal: t("plans.2.ideal"),
            popular: false,
            color: "purple"
        }
    ]

    const serviceNames = ["Hálózat - Alap Táv-beállítás", "Hálózat - Pro Konfiguráció", "Hálózat - Biztonsági Audit"]

    return (
        <div className="flex flex-col min-h-screen bg-transparent">
            {/* Hero with 3D Visualization */}
            <NetworkHero />

            {/* Services Grid */}
            <section className="py-24 md:py-32 relative bg-transparent">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-[10px] font-black tracking-[0.4em] uppercase rounded-full bg-white/[0.03] text-primary border border-white/10">
                            <Network className="h-3 w-3" />
                            {t("subtitle")}
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">
                            {t("title")}
                        </h2>
                        <p className="text-xl text-white/40 max-w-2xl mx-auto font-medium">
                            {t("description")}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="h-full bg-white/[0.02] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.04] transition-colors duration-300">
                                    <div className="p-3 inline-block rounded-2xl bg-primary/10 border border-primary/20 mb-6">
                                        <service.icon className="h-8 w-8 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-3">{service.title}</h3>
                                    <p className="text-white/60 font-medium mb-6 leading-relaxed">{service.desc}</p>
                                    <ul className="space-y-3">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                                <span className="text-white/80 text-sm font-medium">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 md:py-32 relative bg-transparent overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <FadeIn>
                            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-[10px] font-black tracking-[0.4em] uppercase rounded-full bg-white/[0.03] text-primary border border-white/10">
                                <Sparkles className="h-3 w-3" />
                                {t("pricing_badge")}
                            </div>
                            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-6">
                                {t("pricing_title")}
                            </h2>
                            <p className="text-xl text-white/40 max-w-2xl mx-auto font-medium">
                                {t("pricing_desc")}
                            </p>
                        </FadeIn>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative group"
                            >
                                {plan.popular && (
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                                        <div className="bg-gradient-to-r from-cyan-500 to-primary text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                                            {t("plans.1.popular")}
                                        </div>
                                    </div>
                                )}

                                <SpotlightCard className={`h-full bg-white/[0.02] border-white/10 rounded-[48px] p-10 flex flex-col ${plan.popular ? 'border-primary/50 bg-primary/[0.02]' : ''}`}>
                                    <div className="mb-10">
                                        <Badge className="mb-4 bg-white/[0.05] border-white/10 text-white/60 font-black tracking-widest uppercase text-[10px] py-1.5 px-4">
                                            {plan.badge}
                                        </Badge>
                                        <h3 className="text-3xl font-black text-white mb-4">{plan.name}</h3>
                                        <p className="text-white/40 font-medium leading-relaxed">{plan.desc}</p>
                                    </div>

                                    <div className="mb-12">
                                        <div className="flex items-baseline gap-2">
                                            <div className="text-5xl font-black text-white tracking-tighter">
                                                {tServices('item_labels.pricing_from_format', {
                                                    price: getPriceString(plan.price)
                                                })}
                                            </div>
                                        </div>
                                        <p className="text-white/20 font-black uppercase tracking-widest text-[10px] mt-4">{plan.sub ? plan.sub.replace(/\bHUF\b/gi, currency) : ""}</p>
                                    </div>

                                    <div className="flex-1 space-y-4 mb-12">
                                        {plan.features.map((feature, j) => (
                                            <div key={j} className="flex items-start gap-3 group/item">
                                                <div className="mt-1 h-5 w-5 rounded-full bg-white/[0.05] flex items-center justify-center group-hover/item:bg-primary/20 transition-colors flex-shrink-0">
                                                    <CheckCircle2 className="h-3 w-3 text-primary" />
                                                </div>
                                                <span className="text-white/60 font-medium group-hover/item:text-white transition-colors text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-8 border-t border-white/5 mt-auto">
                                        <p className="text-xs italic text-white/20 mb-8">{plan.ideal}</p>
                                        <CheckoutButton
                                            serviceName={serviceNames[i]}
                                            price={plan.price}
                                            currency={currency}
                                            className={`w-full h-16 rounded-2xl text-lg font-black uppercase tracking-tight transition-all duration-500 ${plan.popular ? 'bg-primary hover:bg-primary/90 text-white shadow-[0_20px_40px_-10px_rgba(6,182,212,0.4)]' : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10'}`}
                                        >
                                            {tServices("cta_buy_now")}
                                            <ArrowRight className="ml-3 h-6 w-6" />
                                        </CheckoutButton>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 md:py-32 relative bg-transparent">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-[48px] p-12 text-center">
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
                            {t("cta_title")}
                        </h2>
                        <p className="text-xl text-white/60 font-medium mb-8 max-w-2xl mx-auto">
                            {t("cta_description")}
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Button
                                size="lg"
                                className="h-16 px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-tight shadow-[0_20px_40px_-10px_rgba(6,182,212,0.4)]"
                                asChild
                            >
                                <Link href={{ pathname: "/ajanlatkeres", query: { service: "Hálózatépítés" } }} rel="nofollow">
                                    {t("cta_button")} <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="h-16 px-8 rounded-2xl border-white/20 hover:bg-white/5 text-white font-bold"
                                asChild
                            >
                                <Link href="/demo">
                                    {t("cta_secondary")}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
