import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DiseaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DiseaseModal = ({ isOpen, onClose }: DiseaseModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md shadow-modal">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl text-foreground">Map Disease to Codes</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="disease-select" className="text-sm font-medium text-foreground">
              Select Traditional Disease Name
            </Label>
            <Select>
              <SelectTrigger id="disease-select">
                <SelectValue placeholder="Choose a disease..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="viral-fever">Viral Fever</SelectItem>
                <SelectItem value="common-cold">Common Cold</SelectItem>
                <SelectItem value="typhoid">Typhoid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="icd-code" className="text-sm font-medium text-foreground">
                ICD-11 Code
              </Label>
              <Input
                id="icd-code"
                placeholder="ICD-11 Code will appear here"
                readOnly
                className="bg-muted text-muted-foreground cursor-not-allowed"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="namaste-code" className="text-sm font-medium text-foreground">
                NAMASTE Code
              </Label>
              <Input
                id="namaste-code"
                placeholder="NAMASTE Code will appear here"
                readOnly
                className="bg-muted text-muted-foreground cursor-not-allowed"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tm2-code" className="text-sm font-medium text-foreground">
                TM2 Code
              </Label>
              <Input
                id="tm2-code"
                placeholder="TM2 Code will appear here"
                readOnly
                className="bg-muted text-muted-foreground cursor-not-allowed"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DiseaseModal;