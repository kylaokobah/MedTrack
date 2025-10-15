import PageHeader from "@/components/shared/page-header"
import CreateOrderForm from "@/components/orders/create-order-form"

export default function CreateOrderPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Create New Order" />
      <CreateOrderForm />
    </div>
  )
}
