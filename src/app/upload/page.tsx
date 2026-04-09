import { AudioUploadForm } from '@/components/upload/AudioUploadForm'
import { DocumentUploadForm } from '@/components/upload/DocumentUploadForm'
import { Upload } from 'lucide-react'

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-primary uppercase tracking-widest mb-1">
          Ingest
        </p>
        <h1 className="text-2xl font-heading font-bold tracking-tight">Upload</h1>
        <p className="text-muted-foreground text-sm mt-1">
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
