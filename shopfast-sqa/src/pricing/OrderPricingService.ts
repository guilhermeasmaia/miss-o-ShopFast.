// Tipos bem definidos (clareza de domínio)
type PaymentDetails = {
    availableBalance: number;
};

type Order = {
    totalAmount: number;
    couponCode?: string;
};

// Serviço de cupom (isolado, sem API externa)
class CouponService {
    static getDiscountPercentage(couponCode?: string): number {
        if (!couponCode) return 0;

        const coupons: Record<string, number> = {
            BLACK50: 0.5
        };

        return coupons[couponCode] || 0;
    }
}

// Serviço principal (regra de negócio limpa)
export class OrderPricingService {

    calculateFinalAmount(order: Order, payment: PaymentDetails): number {
        this.validateOrder(order);

        const discount = this.calculateDiscount(order);
        const finalAmount = order.totalAmount - discount;

        this.ensurePaymentCapability(finalAmount, payment);

        return finalAmount;
    }

    // Validação básica
    private validateOrder(order: Order): void {
        if (order.totalAmount <= 0) {
            throw new Error("Valor do pedido inválido.");
        }
    }

    // Cálculo de desconto
    private calculateDiscount(order: Order): number {
        const discountRate = CouponService.getDiscountPercentage(order.couponCode);
        return order.totalAmount * discountRate;
    }

    // REGRA CRÍTICA (impede o erro da Black Friday)
    private ensurePaymentCapability(amount: number, payment: PaymentDetails): void {
        if (payment.availableBalance < amount) {
            throw new Error("Pagamento insuficiente para concluir o pedido.");
        }
    }
}