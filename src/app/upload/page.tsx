import { AudioUploadForm } from '@/components/upload/AudioUploadForm'
import { DocumentUploadForm } from '@/components/upload/DocumentUploadForm'

export default function UploadPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Upload</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Process audio recordings or extract text from policy documents
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <AudioUploadForm />
        <DocumentUploadForm />
      </div>
    </div>
  )
}
