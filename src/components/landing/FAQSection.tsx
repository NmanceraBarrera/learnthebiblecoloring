import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Para qué edad es recomendado el ebook?",
    answer: "El ebook está diseñado para niños de 3 a 10 años. Las historias están narradas con lenguaje sencillo y las ilustraciones son simples para que incluso los más pequeños puedan colorear. Los niños mayores pueden leer las historias por sí mismos y hacer reflexiones más profundas."
  },
  {
    question: "¿En qué formato viene el ebook?",
    answer: "El ebook viene en formato PDF de alta calidad, optimizado para que puedas imprimirlo en casa las veces que necesites. También puedes verlo en tablets o computadoras si prefieres colorear digitalmente."
  },
  {
    question: "¿Cómo recibo el ebook después de la compra?",
    answer: "Inmediatamente después de completar tu compra en Hotmart, recibirás un correo electrónico con el enlace de descarga. También podrás acceder al ebook desde tu cuenta de Hotmart en cualquier momento."
  },
  {
    question: "¿Puedo imprimir las páginas para colorear?",
    answer: "¡Absolutamente! El ebook está diseñado para ser impreso. Puedes imprimir las páginas cuantas veces quieras para que varios niños puedan colorear la misma historia, o para que tu hijo pueda repetir sus favoritas."
  },
  {
    question: "¿Necesito una cuenta de Hotmart para comprar?",
    answer: "No necesitas tener una cuenta previa de Hotmart. Durante el proceso de compra podrás crear una cuenta fácilmente para acceder a tu ebook y futuras compras."
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "A través de Hotmart puedes pagar con tarjeta de crédito, débito, PayPal, y otros métodos de pago locales según tu país. Todas las transacciones son 100% seguras."
  },
  {
    question: "¿Tienen soporte si tengo problemas con la descarga?",
    answer: "Sí, puedes escribirnos a learthebiblecoloring@gmail.com y te ayudaremos a resolver cualquier problema con tu descarga o acceso al ebook."
  },
  {
    question: "¿Las historias son fieles a la Biblia?",
    answer: "Sí, todas las historias están basadas directamente en el texto bíblico. Narramos los eventos de forma sencilla y comprensible para niños, pero siempre siendo fieles a la Palabra de Dios. No añadimos doctrinas ni interpretaciones que no estén en la Escritura."
  }
];

export const FAQSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-sky/10 text-sky-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="text-3xl md:text-4xl font-heading mb-4">
            ¿Tienes dudas?
          </h2>
          <p className="text-lg text-muted-foreground">
            Aquí respondemos las preguntas más comunes sobre el ebook
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-cream rounded-xl border border-border px-6 data-[state=open]:shadow-soft"
            >
              <AccordionTrigger className="text-left font-heading text-lg hover:text-gold-dark hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-cream to-cream-dark rounded-2xl p-8">
          <p className="text-lg mb-4">
            ¿No encontraste la respuesta que buscabas?
          </p>
          <a 
            href="mailto:learthebiblecoloring@gmail.com"
            className="inline-flex items-center gap-2 text-sky-dark font-semibold hover:text-sky transition-colors"
          >
            📧 learthebiblecoloring@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
};
