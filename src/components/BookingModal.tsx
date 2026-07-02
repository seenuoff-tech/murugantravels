import React, { useState, useEffect } from "react";
import { X, CheckCircle } from "lucide-react";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: { type: string; name: string; id: string; price?: number | string } | null;
}

export default function BookingModal({ isOpen, onClose, selectedPackage }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickupDate: "",
    pickupTime: "",
    adults: "12",
    children: "0",
    pickupLocation: "",
    dropLocation: "",
    state: "Tamil Nadu",
  });
  
  const [paymentTo, setPaymentTo] = useState<"driver" | "office">("driver");
  const [paymentType, setPaymentType] = useState<"full" | "partial">("full");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "bank_transfer">("online");
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { Razorpay } = useRazorpay();

  const [packageCost, setPackageCost] = useState(0);
  const gstAmount = Math.round(packageCost * 0.05 * 100) / 100;
  const totalAmount = packageCost + gstAmount;
  const payableAmount = paymentType === "full" ? totalAmount : Math.round(totalAmount * 0.20 * 100) / 100;

  useEffect(() => {
    if (selectedPackage) {
      let price = 0;
      if (selectedPackage.price) {
        if (typeof selectedPackage.price === 'string') {
          price = parseInt(selectedPackage.price.replace(/[^0-9]/g, ''), 10) || 0;
        } else {
          price = selectedPackage.price;
        }
      }
      setPackageCost(price);
      setSubmitted(false);
      setErrorMessage("");
    }
  }, [selectedPackage]);

  if (!isOpen || !selectedPackage) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage("Please enter both your name and Phone number.");
      return;
    }

    const sendWhatsAppMessage = () => {
      const text = `*New Booking Request!*\n\n*Package:* ${selectedPackage.name}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Pickup Date:* ${formData.pickupDate}\n*Pickup Time:* ${formData.pickupTime}\n*Adults:* ${formData.adults}\n*Children:* ${formData.children}\n*Pickup Location:* ${formData.pickupLocation}\n*Drop Location:* ${formData.dropLocation}\n*Payment Method:* ${paymentMethod === 'online' ? 'Online Gateway' : 'Bank Transfer'}\n*Payable Amount:* ₹${payableAmount}`;
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/919884845077?text=${encodedText}`, '_blank');
    };

    if (paymentMethod === "online" && payableAmount > 0 && Razorpay) {
      const options: any = {
        key: "rzp_test_YOUR_KEY_HERE",
        amount: Math.round(payableAmount * 100), // Amount in paise
        currency: "INR",
        name: "Murugan Travels",
        description: `Booking: ${selectedPackage.name}`,
        handler: (response: any) => {
          console.log("Payment Successful", response);
          setSubmitted(true);
          sendWhatsAppMessage();
        },
        prefill: {
          name: formData.name,
          contact: formData.phone,
          email: formData.email,
        },
        theme: {
          color: "#000000",
        },
      };

      const rzp = new Razorpay(options);
      rzp.on("payment.failed", function () {
        setErrorMessage("Payment failed. Please try again.");
      });
      rzp.open();
    } else {
      setSubmitted(true);
      sendWhatsAppMessage();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white shadow-2xl rounded-xl my-auto flex flex-col font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Package Information</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 pb-8 overflow-y-auto max-h-[80vh]">
          {submitted ? (
            <div className="flex flex-col items-center text-center py-12 space-y-4">
              <div className="h-16 w-16 bg-green-50 border border-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h4>
              <p className="text-gray-500 max-w-md">
                Thank you {formData.name}. Your booking for <strong>{selectedPackage.name}</strong> has been received. We will contact you shortly.
              </p>
              {paymentMethod === "bank_transfer" && (
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg w-full max-w-md text-sm text-gray-800 text-left space-y-1 mt-4">
                  <p className="font-bold text-gray-900 mb-2">Please complete your payment:</p>
                  <p><span className="font-semibold">Bank Name:</span> Federal Bank</p>
                  <p><span className="font-semibold">Account Name:</span> Murugan Travels</p>
                  <p><span className="font-semibold">Account Number:</span> 24500200001460</p>
                  <p><span className="font-semibold">IFSC Code:</span> FDRL0002450</p>
                  <p><span className="font-semibold">Branch:</span> Chinniyampalayam Branch</p>
                  <p className="font-bold text-orange-600 mt-2">Amount to pay: ₹{payableAmount.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
                  <p className="text-xs text-gray-500 mt-2">* Please share the payment screenshot on our WhatsApp number (+91 98848 45077).</p>
                </div>
              )}
              <button
                onClick={onClose}
                className="mt-6 bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {errorMessage && (
                <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm font-medium">
                  {errorMessage}
                </div>
              )}

              {/* Top Section: Image & Table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-2">
                <div className="w-full aspect-[16/9] lg:aspect-[4/3] rounded-sm overflow-hidden bg-gray-100 border border-gray-200">
                  {/* Placeholder image resembling Ooty lake */}
                  <img 
                    src="/img/ooty.jpg" 
                    alt={selectedPackage.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=800&auto=format&fit=crop';
                    }}
                  />
                </div>

                <div className="flex flex-col">
                  <h3 className="text-[17px] font-bold text-gray-900 mb-4 text-center lg:text-right">{selectedPackage.name}</h3>
                  <div className="border border-gray-200 rounded-sm overflow-hidden text-xs">
                    <div className="grid grid-cols-[1fr_1fr] border-b border-gray-200">
                      <div className="p-3 text-gray-600 border-r border-gray-200">Vehicle Name</div>
                      <div className="p-3 text-gray-900 uppercase">TRAVELLER 12 SEATER</div>
                    </div>
                    <div className="grid grid-cols-[1fr_1fr] border-b border-gray-200">
                      <div className="p-3 text-gray-600 border-r border-gray-200">Seats</div>
                      <div className="p-3 text-gray-900">12 + 1</div>
                    </div>
                    <div className="grid grid-cols-[1fr_1fr] border-b border-gray-200">
                      <div className="p-3 text-gray-600 border-r border-gray-200">Package Cost</div>
                      <div className="p-3 text-gray-900">₹{packageCost.toFixed(2)}</div>
                    </div>
                    <div className="grid grid-cols-[1fr_1fr] border-b border-gray-200">
                      <div className="p-3 text-gray-600 border-r border-gray-200">GST (5%)</div>
                      <div className="p-3 text-gray-900">₹{gstAmount.toFixed(2)}</div>
                    </div>
                    <div className="grid grid-cols-[1fr_1fr]">
                      <div className="p-3 text-gray-600 border-r border-gray-200">Total Amount</div>
                      <div className="p-3 text-gray-900">₹{totalAmount.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="block text-sm font-bold text-gray-900">Name:</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Email:</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Phone Number:</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Pickup Date:</label>
                  <input
                    type="date"
                    name="pickupDate"
                    required
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Pickup time</label>
                  <input
                    type="time"
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Adult:</label>
                  <input
                    type="number"
                    name="adults"
                    min="1"
                    value={formData.adults}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Child:</label>
                  <input
                    type="number"
                    name="children"
                    min="0"
                    value={formData.children}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Pickup Location:</label>
                  <textarea
                    name="pickupLocation"
                    rows={2}
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all resize-none"
                  ></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">Drop Locations:</label>
                  <textarea
                    name="dropLocation"
                    rows={2}
                    value={formData.dropLocation}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all resize-none"
                  ></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-gray-900">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full bg-gray-100/50 border border-gray-200 rounded px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>
              </div>

              {/* Payments Section */}
              <div className="pt-2 space-y-4">
                <h4 className="font-bold text-gray-900">Payments</h4>
                
                <div className="flex gap-6 items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="paymentTo" 
                      value="driver" 
                      checked={paymentTo === "driver"} 
                      onChange={() => setPaymentTo("driver")}
                      className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm font-bold text-gray-900">Driver</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="paymentTo" 
                      value="office" 
                      checked={paymentTo === "office"} 
                      onChange={() => setPaymentTo("office")}
                      className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm font-bold text-gray-900">Office</span>
                  </label>
                </div>

                <div className="flex gap-6 items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="paymentType" 
                      value="full" 
                      checked={paymentType === "full"} 
                      onChange={() => setPaymentType("full")}
                      className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm font-bold text-gray-900">Full Payment</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="paymentType" 
                      value="partial" 
                      checked={paymentType === "partial"} 
                      onChange={() => setPaymentType("partial")}
                      className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm font-bold text-gray-900">Off Payment (20%)</span>
                  </label>
                </div>

                <div className="pt-2">
                  <h4 className="font-bold text-gray-900 mb-3">Payment Method</h4>
                  <div className="flex gap-6 items-center">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="online" 
                        checked={paymentMethod === "online"} 
                        onChange={() => setPaymentMethod("online")}
                        className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="text-sm font-bold text-gray-900">Online Gateway</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="bank_transfer" 
                        checked={paymentMethod === "bank_transfer"} 
                        onChange={() => setPaymentMethod("bank_transfer")}
                        className="w-4 h-4 text-blue-500 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="text-sm font-bold text-gray-900">Bank Transfer</span>
                    </label>
                  </div>
                  
                  {paymentMethod === "bank_transfer" && (
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg mt-4 text-sm text-gray-800 space-y-1">
                      <p className="font-bold text-gray-900 mb-2">Our Bank Details:</p>
                      <p><span className="font-semibold">Bank Name:</span> Federal Bank</p>
                      <p><span className="font-semibold">Account Name:</span> Murugan Travels</p>
                      <p><span className="font-semibold">Account Number:</span> 24500200001460</p>
                      <p><span className="font-semibold">IFSC Code:</span> FDRL0002450</p>
                      <p><span className="font-semibold">Branch:</span> Chinniyampalayam Branch</p>
                    </div>
                  )}
                </div>

                <div className="space-y-1 pt-2">
                  <div className="text-2xl font-bold text-gray-900">
                    Payable Amount ₹{payableAmount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </div>
                  <p className="text-[10px] text-gray-700">* (Payment gateway charges 1.4% applicable)</p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-black hover:bg-gray-800 text-white font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-colors"
                  >
                    Cab Booking
                  </button>
                </div>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}
