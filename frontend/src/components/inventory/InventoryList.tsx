import { InventoryItem } from '@/types/api';
import { t } from '@/lib/i18n/translate';

export default function InventoryList({ items }: { items: InventoryItem[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>{t("Name")}</th>
          <th>{t("Quantity")}</th>
          <th>{t("Price")}</th>
          <th>{t("Supplier")}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td className="font-semibold">{item.name}</td>
            <td>{item.current_quantity}</td>
            <td>${item.unit_price}</td>
            <td>{item.supplier}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 