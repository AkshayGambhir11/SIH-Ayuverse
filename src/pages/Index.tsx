import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Navigation from "@/components/Navigation";
import PatientCard from "@/components/PatientCard";
import DiseaseModal from "@/components/DiseaseModal";
import { Input } from "@/components/ui/input";

interface Patient {
  id: string;
  name: string;
  abhaId: string;
  age: string;
  gender: string;
}

const dummyPatients: Patient[] = [
  {
    id: "1",
    name: "Aarav Sharma",
    abhaId: "12-3456-7890-1234",
    age: "34 Years",
    gender: "Male"
  },
  {
    id: "2",
    name: "Priya Patel",
    abhaId: "98-7654-3210-5678",
    age: "28 Years",
    gender: "Female"
  },
  {
    id: "3",
    name: "Rajesh Kumar",
    abhaId: "11-2233-4455-6677",
    age: "45 Years",
    gender: "Male"
  },
  {
    id: "4",
    name: "Ananya Singh",
    abhaId: "22-4455-6677-8899",
    age: "31 Years",
    gender: "Female"
  },
  {
    id: "5",
    name: "Vikram Gupta",
    abhaId: "33-5566-7788-9900",
    age: "52 Years",
    gender: "Male"
  },
  {
    id: "6",
    name: "Deepika Reddy",
    abhaId: "44-6677-8899-0011",
    age: "29 Years",
    gender: "Female"
  },
  {
    id: "7",
    name: "Arjun Mehta",
    abhaId: "55-7788-9900-1122",
    age: "38 Years",
    gender: "Male"
  },
  {
    id: "8",
    name: "Kavya Iyer",
    abhaId: "66-8899-0011-2233",
    age: "26 Years",
    gender: "Female"
  }
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter patients based on ABHA ID search
  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return dummyPatients;
    return dummyPatients.filter(patient =>
      patient.abhaId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Show Add Disease button only when exactly one patient is found
  const showAddDiseaseButton = filteredPatients.length === 1;

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-6 py-8 flex flex-col overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col h-full">
          <div className="flex-shrink-0 mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-6">Patient Records</h1>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search by Patient ABHA ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card border-border focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Scrollable Patient Records Container */}
          <div className="flex-1 overflow-hidden">
            <div className="h-[450px] overflow-y-auto pr-2">
              <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {filteredPatients.map((patient) => (
                  <PatientCard
                    key={patient.id}
                    patient={patient}
                    showAddDiseaseButton={showAddDiseaseButton}
                    onAddDisease={() => setIsModalOpen(true)}
                  />
                ))}
              </div>

              {filteredPatients.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No patients found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <DiseaseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default Index;
