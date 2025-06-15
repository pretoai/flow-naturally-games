
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CreditCard, Download, Printer, Shield, Check } from 'lucide-react';

interface BillingProps {
  isHighContrast: boolean;
}

export const Billing: React.FC<BillingProps> = ({ isHighContrast }) => {
  const [isUpdatingPayment, setIsUpdatingPayment] = useState(false);

  const billingHistory = [
    { date: '2024-05-15', amount: '$9.99', status: 'Paid' },
    { date: '2024-04-15', amount: '$9.99', status: 'Paid' },
    { date: '2024-03-15', amount: '$9.99', status: 'Paid' },
  ];

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Billing Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Subscription & Billing</h1>
          <div className="text-xl mb-2">
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
              Free Trial - 7 days remaining
            </span>
          </div>
          <p className="text-lg text-muted-foreground">
            Your trial ends on June 22, 2024
          </p>
        </div>

        <div className="space-y-8">
          {/* Subscription Plan Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Reveflow Family Flow - $9.99/month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="flex items-center gap-3 text-lg">
                  <Check className="h-6 w-6 text-green-600" />
                  <span>Up to 6 family flow members</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <Check className="h-6 w-6 text-green-600" />
                  <span>All flow games included</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <Check className="h-6 w-6 text-green-600" />
                  <span>Completely ad-free flow</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <Check className="h-6 w-6 text-green-600" />
                  <span>Priority flow support</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              {!isUpdatingPayment ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-lg">
                    <CreditCard className="h-6 w-6" />
                    <span>No payment method on file</span>
                  </div>
                  <Button 
                    onClick={() => setIsUpdatingPayment(true)}
                    className="min-h-[50px] text-lg px-8"
                  >
                    Add Payment Method
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-green-600">Secure Payment Processing</span>
                  </div>
                  
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="cardNumber" className="text-lg font-medium">Card Number</Label>
                      <Input 
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className="min-h-[50px] text-lg"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="text-lg font-medium">Expiration Date</Label>
                        <Input 
                          id="expiry"
                          placeholder="MM/YY"
                          className="min-h-[50px] text-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="text-lg font-medium">Security Code</Label>
                        <Input 
                          id="cvv"
                          placeholder="123"
                          className="min-h-[50px] text-lg"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="billingAddress" className="text-lg font-medium">Billing Address</Label>
                      <Input 
                        id="billingAddress"
                        placeholder="123 Main Street"
                        className="min-h-[50px] text-lg mb-2"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <Input placeholder="City" className="min-h-[50px] text-lg" />
                        <Input placeholder="State" className="min-h-[50px] text-lg" />
                        <Input placeholder="ZIP Code" className="min-h-[50px] text-lg" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button className="min-h-[50px] text-lg px-8">
                      Save Payment Method
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsUpdatingPayment(false)}
                      className="min-h-[50px] text-lg px-8"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Billing History Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Billing History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-lg">Date</TableHead>
                    <TableHead className="text-lg">Amount</TableHead>
                    <TableHead className="text-lg">Status</TableHead>
                    <TableHead className="text-lg">Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {billingHistory.map((charge, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-lg">{charge.date}</TableCell>
                      <TableCell className="text-lg">{charge.amount}</TableCell>
                      <TableCell className="text-lg">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                          {charge.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            PDF
                          </Button>
                          <Button variant="outline" size="sm">
                            <Printer className="h-4 w-4 mr-1" />
                            Print
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Subscription Management */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Subscription Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" className="min-h-[50px] text-lg px-8 w-full">
                  Pause Subscription
                </Button>
                <Button variant="destructive" className="min-h-[50px] text-lg px-8 w-full">
                  Cancel Subscription
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                  Need help? Call us at 1-800-BRAIN-55
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
