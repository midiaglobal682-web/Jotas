import { STORE_ORDER_CONFIG } from '../config/storeConfig';
import type { CartItem, CheckoutFormData } from '../types/order';
import {
  calculateCartSubtotal,
  calculateItemLineTotal,
  calculateOrderTotal,
  formatBRL,
  getDeliveryFeeInfo,
  parseCurrencyInput,
} from './orderCalculations';

function formatAddressLines(checkout: CheckoutFormData): string {
  const { address } = checkout;
  const line1 = `${address.street.trim()}, nº ${address.number.trim()}`;
  const details: string[] = [line1];

  if (address.complement.trim()) {
    details.push(`Complemento: ${address.complement.trim()}`);
  }
  details.push(`Bairro: ${address.neighborhood.trim()}`);
  if (address.cep.trim()) {
    details.push(`CEP: ${address.cep.trim()}`);
  }
  if (address.reference.trim()) {
    details.push(`Referência: ${address.reference.trim()}`);
  }

  const feeInfo = getDeliveryFeeInfo('entrega', address.zoneId);
  details.push(`Região informada: ${feeInfo.zoneLabel}`);

  return details.join('\n');
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  checkout: CheckoutFormData
): string {
  const subtotal = calculateCartSubtotal(items);
  const deliveryInfo = getDeliveryFeeInfo(checkout.mode, checkout.address.zoneId);
  const total = calculateOrderTotal(subtotal, deliveryInfo.fee);

  const selectedPayment = STORE_ORDER_CONFIG.paymentMethods.find(
    (method) => method.id === checkout.paymentMethodId
  );

  const lines: string[] = [
    `NOVO PEDIDO — ${STORE_ORDER_CONFIG.orderBrandTitle}`,
    '',
    'Olá! Gostaria de realizar o seguinte pedido:',
    '',
    'CLIENTE:',
    `Nome: ${checkout.customerName.trim()}`,
    '',
    'MODALIDADE:',
    checkout.mode === 'entrega' ? 'Entrega' : 'Retirada no local',
    '',
    'ITENS DO PEDIDO:',
  ];

  items.forEach((item) => {
    const displayName = item.subtitle ? `${item.name} (${item.subtitle})` : item.name;
    lines.push('');
    lines.push(`${item.quantity} x ${displayName}`);

    if (item.addons.length > 0) {
      const addonsText = item.addons
        .map((addon) =>
          addon.quantity > 1
            ? `${addon.quantity}x ${addon.name} (${formatBRL(addon.price * addon.quantity)})`
            : `${addon.name} (${formatBRL(addon.price)})`
        )
        .join(', ');
      lines.push(`- Adicionais: ${addonsText}`);
    }

    if (item.notes.trim()) {
      lines.push(`- Observações: ${item.notes.trim()}`);
    }

    lines.push(`- Valor do item: ${formatBRL(calculateItemLineTotal(item))}`);
  });

  lines.push('');
  lines.push('RESUMO FINANCEIRO:');
  lines.push('');
  lines.push(`Subtotal: ${formatBRL(subtotal)}`);

  if (checkout.mode === 'entrega') {
    lines.push(`Taxa de entrega: ${deliveryInfo.feeLabel}`);
    if (deliveryInfo.fee !== null) {
      lines.push(`TOTAL: ${formatBRL(total)}`);
    } else {
      lines.push(`TOTAL: ${formatBRL(total)} (+ taxa de entrega a confirmar)`);
    }
  } else {
    lines.push(`TOTAL: ${formatBRL(total)}`);
  }

  if (checkout.mode === 'entrega') {
    lines.push('');
    lines.push('ENDEREÇO DE ENTREGA:');
    lines.push(formatAddressLines(checkout));
  } else {
    lines.push('');
    lines.push('ENDEREÇO PARA RETIRADA:');
    lines.push(STORE_ORDER_CONFIG.pickupAddress);
  }

  lines.push('');
  lines.push('FORMA DE PAGAMENTO:');
  lines.push(
    selectedPayment
      ? selectedPayment.label
      : 'A confirmar com a hamburgueria no WhatsApp'
  );

  if (selectedPayment?.supportsChange) {
    lines.push('');
    lines.push('TROCO:');
    if (checkout.needsChange) {
      const parsedChange = parseCurrencyInput(checkout.changeFor);
      lines.push(
        parsedChange !== null
          ? `Sim, troco para ${formatBRL(parsedChange)}`
          : 'Sim (valor a confirmar)'
      );
    } else {
      lines.push('Não precisa de troco');
    }
  }

  lines.push('');
  lines.push('Aguardo a confirmação do pedido. Obrigado!');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  checkout: CheckoutFormData
): string {
  const message = buildWhatsAppOrderMessage(items, checkout);
  return `https://wa.me/${STORE_ORDER_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
