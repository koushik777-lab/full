import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Users, Clock } from "lucide-react";
import EnquiryModal from "@/components/enquiry-modal";
import LoginModal from "@/components/login-modal";
import RegisterModal from "@/components/register-modal";
import { useAuth } from "@/lib/auth";
import type { Travel } from "@shared/schema";

export default function TravelPage() {
  const { user } = useAuth();
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedTravel, setSelectedTravel] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: travels = [], isLoading } = useQuery<Travel[]>({
    queryKey: ["/api/travels"],
  });

  const filteredTravels = travels.filter(travel =>
    travel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    travel.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    travel.destinations.some(dest => dest.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleTravelEnquiry = (travelId: string) => {
    if (!user) {
      setIsLoginModalOpen(true);
    } else {
      setSelectedTravel(travelId);
      setIsEnquiryModalOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading travel packages...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20" data-testid="travel-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4" data-testid="travel-title">
            Sacred Travel Packages
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="travel-description">
            Embark on transformative spiritual journeys to India's most sacred destinations with expert guidance and authentic experiences
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <Input
            type="text"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
            data-testid="travel-search"
          />
        </div>

        {/* Travel Packages Grid */}
        {filteredTravels.length === 0 ? (
          <div className="text-center py-16">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground mb-2">No travel packages found</p>
            <p className="text-muted-foreground">
              {searchQuery ? "Try adjusting your search terms" : "Travel packages will be available soon"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTravels.map((travel) => (
              <Card 
                key={travel.id} 
                className="overflow-hidden hover:shadow-lg transition-shadow"
                data-testid={`travel-card-${travel.id}`}
              >
                <img 
                  src={travel.images[0] || "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=400"}
                  alt={travel.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "data:image/jpeg;base64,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";
                  }}
                />
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">{travel.name}</h3>
                    <p className="text-muted-foreground mb-3">{travel.description}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{travel.destinations.join(", ")}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>{travel.duration}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Users className="w-4 h-4 mr-2" />
                        <span>Max {travel.maxPeople} people</span>
                      </div>
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div className="mb-4">
                    <h4 className="font-medium text-card-foreground mb-2">Included:</h4>
                    <div className="flex flex-wrap gap-1">
                      {travel.inclusions.slice(0, 3).map((inclusion, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {inclusion}
                        </Badge>
                      ))}
                      {travel.inclusions.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{travel.inclusions.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">₹{travel.price.toLocaleString()}</span>
                    <Button
                      onClick={() => handleTravelEnquiry(travel.id)}
                      data-testid={`enquire-travel-${travel.id}`}
                    >
                      Book Package
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <EnquiryModal 
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        defaultServiceType="travel"
        defaultServiceId={selectedTravel}
      />
      
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToRegister={() => {
          setIsLoginModalOpen(false);
          setIsRegisterModalOpen(true);
        }}
      />
      
      <RegisterModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onSwitchToLogin={() => {
          setIsRegisterModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />
    </div>
  );
}
