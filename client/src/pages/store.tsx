import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import EnquiryModal from "@/components/enquiry-modal";
import LoginModal from "@/components/login-modal";
import RegisterModal from "@/components/register-modal";
import { useAuth } from "@/lib/auth";
import type { Product } from "@shared/schema";

export default function Store() {
  const { user } = useAuth();
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleProductEnquiry = (productId: string) => {
    if (!user) {
      setIsLoginModalOpen(true);
    } else {
      setSelectedProduct(productId);
      setIsEnquiryModalOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading spiritual products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20" data-testid="store-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4" data-testid="store-title">
            Spiritual Store
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="store-description">
            Discover authentic spiritual items, blessed malas, sacred artifacts, and traditional products to enhance your spiritual journey
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
            data-testid="product-search"
          />
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground mb-2">No products found</p>
            <p className="text-muted-foreground">
              {searchQuery ? "Try adjusting your search terms" : "Products will be available soon"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden hover:shadow-lg transition-shadow"
                data-testid={`product-card-${product.id}`}
              >
                <img 
                  src={product.images[0] || "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&auto=format&fit=crop&w=400"}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "data:image/jpeg;base64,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";
                  }}
                />
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-card-foreground">{product.name}</h3>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                      <p className="text-sm text-muted-foreground">
                        {product.inStock > 0 ? `${product.inStock} in stock` : "Out of stock"}
                      </p>
                    </div>
                    <Button
                      onClick={() => handleProductEnquiry(product.id)}
                      disabled={product.inStock === 0}
                      data-testid={`enquire-product-${product.id}`}
                    >
                      Enquire Now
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
        defaultServiceType="store"
        defaultServiceId={selectedProduct}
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
