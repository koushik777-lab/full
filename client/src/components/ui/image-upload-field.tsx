import { useState, useRef } from "react";
import { useFieldArray, type Control } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormLabel } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Plus, Trash2, X, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadFieldProps {
  control: Control<any>;
  name: string;
  label: string;
  multiple?: boolean;
  placeholder?: string;
}

export function ImageUploadField({ 
  control, 
  name, 
  label, 
  multiple = true, 
  placeholder = "Enter image URL" 
}: ImageUploadFieldProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Use useFieldArray for multiple images, regular field for single image
  const fieldArrayMethods = multiple ? useFieldArray({
    control,
    name: name as any
  }) : null;
  
  const { fields, append, remove, update } = fieldArrayMethods || { fields: [], append: () => {}, remove: () => {}, update: () => {} };

  const handleFileUpload = async (files: FileList) => {
    if (!files || files.length === 0) return;

    // Validate file types
    const validFiles = Array.from(files).filter(file => {
      const isValidType = ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type);
      if (!isValidType) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a valid image file. Only PNG, JPG, and JPEG files are allowed.`,
          variant: "destructive"
        });
      }
      return isValidType;
    });

    if (validFiles.length === 0) return;

    setIsUploading(true);

    try {
      const formData = new FormData();
      
      if (multiple) {
        validFiles.forEach(file => formData.append('images', file));
        
        const response = await fetch('/api/upload-images', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error('Upload failed');
        }
        
        const result = await response.json();
        
        // Add uploaded paths to the field array
        result.paths.forEach((path: string) => {
          append(path);
        });
        
        toast({
          title: "Success",
          description: `${result.paths.length} image(s) uploaded successfully.`
        });
      } else {
        formData.append('image', validFiles[0]);
        
        const response = await fetch('/api/upload-image', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error('Upload failed');
        }
        
        const result = await response.json();
        
        // For single image, update the first field or add if empty
        if (fields.length === 0) {
          append(result.path);
        } else {
          update(0, result.path);
        }
        
        toast({
          title: "Success",
          description: "Image uploaded successfully."
        });
      }
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Failed to upload image(s). Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUrlAdd = (url: string) => {
    if (url.trim()) {
      append(url.trim());
    }
  };

  const isImageUrl = (url: string) => {
    if (!url || typeof url !== 'string') return false;
    try {
      const urlObj = new URL(url);
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(urlObj.pathname);
    } catch {
      return url.startsWith('/attached_assets/') || /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
    }
  };

  return (
    <div className="space-y-4">
      <FormLabel>{label}</FormLabel>
      
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">Upload Files</TabsTrigger>
          <TabsTrigger value="url">Add URL</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg"
                  multiple={multiple}
                  onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
                  className="hidden"
                />
                
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  {multiple ? "Select multiple images" : "Select an image"} or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  PNG, JPG, JPEG up to 5MB each
                </p>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  {isUploading ? "Uploading..." : "Choose Files"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="url" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <URLInputSection onUrlAdd={handleUrlAdd} placeholder={placeholder} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Display current images */}
      {fields.length > 0 && (
        <div className="space-y-2">
          <FormLabel className="text-sm text-muted-foreground">Current Images</FormLabel>
          <div className="grid grid-cols-1 gap-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                {/* Image preview */}
                <div className="flex-shrink-0 w-16 h-16 bg-muted rounded overflow-hidden">
                  {isImageUrl((field as any).value || field) ? (
                    <img
                      src={(field as any).value || field}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Ccircle cx='9' cy='9' r='2'/%3E%3Cpath d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/%3E%3C/svg%3E";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <ExternalLink className="w-6 h-6" />
                    </div>
                  )}
                </div>
                
                {/* URL input */}
                <Input
                  value={(field as any).value || field}
                  onChange={(e) => update(index, e.target.value)}
                  placeholder={placeholder}
                  className="flex-1"
                />
                
                {/* Remove button */}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => remove(index)}
                  disabled={!multiple && fields.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          
          {multiple && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append("")}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Image
            </Button>
          )}
        </div>
      )}
      
      {/* Add first image button if no images */}
      {fields.length === 0 && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append("")}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Image URL
        </Button>
      )}
    </div>
  );
}

function URLInputSection({ onUrlAdd, placeholder }: { onUrlAdd: (url: string) => void; placeholder: string }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onUrlAdd(url.trim());
      setUrl("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <Input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder={placeholder}
        className="flex-1"
      />
      <Button type="submit" disabled={!url.trim()}>
        <Plus className="w-4 h-4 mr-2" />
        Add
      </Button>
    </form>
  );
}