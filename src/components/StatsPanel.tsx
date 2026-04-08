import SubscriptionCard from "./SubscriptionCard"
import { calcMonthlyCostByCurrency } from "../utils/calcMonthlyCost"
import type { Subscription } from "../types/subscription"

interface StatsPanelProps {
    subscriptions: Subscription[];
    onDeleteSubscription: (id: string) => void;
}

export default function StatsPanel({ subscriptions, onDeleteSubscription }: StatsPanelProps) {
    const costsByCurrency = calcMonthlyCostByCurrency(subscriptions);
    return (
        <div className="stats">
            <div id="monthlyCost">
                <h3>Overall Monthly Cost</h3>
                {Object.entries(costsByCurrency).map(([currency, cost]) => (
                    <p key={currency}>{cost.toFixed(2)} {currency}</p>
                ))}
            </div>
            <div className="cards">

                {subscriptions.map((sub) => (
                    <SubscriptionCard key={sub.id} {...sub} onDelete={onDeleteSubscription} />
                ))}
            </div>
        </div>
    )
}
