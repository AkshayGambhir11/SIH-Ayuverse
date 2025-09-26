import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Patient {
  id: string;
  name: string;
  abhaId: string;
  age: string;
  gender: string;
}

interface PatientCardProps {
  patient: Patient;
  showAddDiseaseButton: boolean;
  onAddDisease: () => void;
}

const PatientCard = ({ patient, showAddDiseaseButton, onAddDisease }: PatientCardProps) => {
  return (
    <Card className="shadow-card hover:shadow-lg transition-all duration-200 border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">{patient.name}</h3>
          <Badge variant="secondary" className="bg-medical-secondary text-medical-primary">
            Patient ID
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">ABHA ID</p>
            <p className="font-mono text-sm text-foreground">{patient.abhaId}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Age</p>
            <p className="text-sm text-foreground">{patient.age}</p>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Gender</p>
          <p className="text-sm text-foreground">{patient.gender}</p>
        </div>
        
        {showAddDiseaseButton && (
          <div className="pt-3 border-t border-border">
            <Button 
              onClick={onAddDisease}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              size="sm"
            >
              + Add Disease
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PatientCard;