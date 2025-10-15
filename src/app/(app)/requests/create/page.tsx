
import PageHeader from "@/components/shared/page-header"
import CreateRequestForm from "@/components/requests/create-request-form"

export default function CreateRequestPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Create Supply Request" />
      <CreateRequestForm />
    </div>
  )
}
