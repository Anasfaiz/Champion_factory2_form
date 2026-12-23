import { FieldError } from "@/components/ui/field-error";
import { photoTypes } from "../validation";

type PhotoUploadProps = {
  previewUrl: string | null;
  onChange: (photo: File | null) => void;
  error?: string;
  className?: string;
};

export const PhotoUpload = ({ previewUrl, onChange, error, className = "" }: PhotoUploadProps) => (
  <div className={className}>
    <label
      htmlFor="photo"
      className="relative flex ml-auto h-29 w-24 cursor-pointer items-center justify-center overflow-hidden pen-box bg-white p-2 text-center text-sm font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-500"
    >
      {previewUrl ? (
        // A local blob preview: next/image cannot optimise it.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={previewUrl} alt="Player photo. Tap to change it." className="absolute inset-0 size-full object-cover" />
      ) : (
        "Add player photo"
      )}
      <input
        id="photo"
        type="file"
        accept={photoTypes.join(",")}
        aria-describedby={error ? "photo-error" : undefined}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange(file);
          e.target.value = "";
        }}
        className="sr-only"
      />
    </label>
    {previewUrl && (
      <button type="button" onClick={() => onChange(null)} className="ml-auto block min-h-8 text-sm font-medium underline underline-offset-4">
        Remove photo
      </button>
    )}
    <FieldError id="photo-error" message={error} />
  </div>
);
