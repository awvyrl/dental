// WhatsApp Business Number (with country code, no +)
const WHATSAPP_NUMBER = "15551234567";
const CLINIC_NAME = "[CLINIC_NAME]";
const PHONE_NUMBER = "(555) 123-4567";

export const getWhatsAppUrl = (message?: string) => {
  const defaultMessage = `Hi ${CLINIC_NAME}, I visited your website and I'd like to book an appointment`;
  const encodedMessage = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

export const getServiceWhatsAppUrl = (serviceName: string) => {
  const message = `Hi ${CLINIC_NAME}, I'm interested in ${serviceName} and would like to know more`;
  return getWhatsAppUrl(message);
};

export const getPhoneUrl = () => {
  return `tel:${PHONE_NUMBER.replace(/[^0-9]/g, '')}`;
};

export { WHATSAPP_NUMBER, CLINIC_NAME, PHONE_NUMBER };
