"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Wine, Coffee, Utensils, Calendar, QrCode } from "lucide-react";
import { QRCode } from "@/components/qr-code";
import Image from "next/image";

const eventSchedule = [
	{ time: "4:00pm – 4:30pm", event: "Red Carpet" },
	{ time: "4:31pm – 4:45pm", event: "Introductions by Anchor" },
	{ time: "4:46pm – 4:50pm", event: "Video about Mauben Tech Company" },
	{ time: "4:51pm – 4:55pm", event: "Introduction of Moderation and Panel Session" },
	{ time: "4:56pm – 5:50pm", event: "Panel Session" },
	{ time: "5:51pm – 6:00pm", event: "Audience Contribution" },
	{ time: "6:01pm – 6:05pm", event: "Break with music & Networking" },
	{ time: "6:06pm – 6:25pm", event: "Companies pitching themselves" },
	{ time: "6:26pm – 6:35pm", event: "Video of product to be launched" },
	{ time: "6:36pm – 7:00pm", event: "Fundraising Session" },
	{ time: "7:01pm – 7:05pm", event: "Vote of thanks & Founder Speech" },
];

const menuItems = {
	drinks: {
		redWine: ["Vartely (sweet)", "Saint Celine (Natural Sweet)", "Castillo De Espana (Sweet Red)", "Baron De Valle (semi Sweet Red Wine)"],
		sparkling: ["Pink Rose", "Moscato Gold"],
		whiteWine: ["Expression (sweet)"],
		juice: ["Pineapple chivita", "Red Grape juice", "Apple"],
	},
	desserts: ["Strawberry Cheesecake", "Chocolate Mousse", "Tiramisu", "Tropical Slice"],
	food: ["Jollof Rice", "Fried Rice"],
};

export default function EventMenu() {
	const [activeTab, setActiveTab] = useState<"schedule" | "menu">("schedule");
	const [showQR, setShowQR] = useState(false);
	const [isQRAccess, setIsQRAccess] = useState(false);

	useEffect(() => {
		const urlParams = new URLSearchParams(window.location.search);
		const fromQR = urlParams.get("qr") === "true" || document.referrer.includes("qr");
		setIsQRAccess(fromQR);
	}, []);

	return (
		<div className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-100">
			{!isQRAccess ? (
				// Full-screen landing page header for direct access
				<div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
					<div className="text-center max-w-4xl mx-auto">
						<div className="flex items-center justify-center mb-8">
							<Image
								src="/images/maubentech-logo.png"
								alt="MaubenTech Logo"
								width={200}
								height={200}
								className="object-contain w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56"
								priority
							/>
						</div>
						<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center text-stone-800 mb-6">
							{"Join Us for an Evening of "}
							<span className="text-amber-600">Elegance</span>
							{", "}
							<span className="text-green-600">Impact</span>
							{" & Innovation"}
						</h1>
						<p className="text-center text-stone-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
							A Corporate Cocktail & Fundraiser Evening Empowering African Youth in Tech
						</p>

						<div className="flex justify-center mb-8">
							<Button
								variant="outline"
								onClick={() => setShowQR(!showQR)}
								className="flex items-center gap-2 border-amber-600 text-amber-600 hover:bg-amber-50 text-lg px-8 py-3">
								<QrCode className="w-5 h-5" />
								{showQR ? "Hide QR Code" : "Show Menu QR Code"}
							</Button>
						</div>

						{showQR && (
							<div className="flex justify-center">
								<div className="bg-white p-6 rounded-lg shadow-lg">
									<QRCode value="http://192.168.100.18:3001?qr=true" size={200} className="mx-auto" />
									<p className="text-sm text-stone-600 mt-4 text-center">Scan to view menu</p>
								</div>
							</div>
						)}
					</div>
				</div>
			) : (
				// Compact header for QR access
				<>
					<div className="bg-white/80 backdrop-blur-sm border-b border-stone-200 sticky top-0 z-10">
						<div className="max-w-4xl mx-auto px-4 py-4">
							<div className="flex items-center justify-center mb-4">
								<Image
									src="/images/maubentech-logo.png"
									alt="MaubenTech Logo"
									width={80}
									height={80}
									className="object-contain w-12 h-12 sm:w-16 sm:h-16"
									priority
								/>
							</div>
							<h1 className="text-lg sm:text-xl font-bold text-center text-stone-800 mb-2">
								{"Evening of "}
								<span className="text-amber-600">Elegance</span>
								{", "}
								<span className="text-green-600">Impact</span>
								{" & Innovation"}
							</h1>
							<p className="text-center text-stone-600 text-sm mb-4">Corporate Cocktail & Fundraiser Evening</p>

							{/* Tab Navigation */}
							<div className="flex justify-center gap-2">
								<Button
									variant={activeTab === "schedule" ? "default" : "outline"}
									onClick={() => setActiveTab("schedule")}
									className={`flex items-center gap-2 ${
										activeTab === "schedule"
											? "bg-green-600 hover:bg-green-700 text-white"
											: "border-green-600 text-green-600 hover:bg-green-50"
									}`}>
									<Calendar className="w-4 h-4" />
									Schedule
								</Button>
								<Button
									variant={activeTab === "menu" ? "default" : "outline"}
									onClick={() => setActiveTab("menu")}
									className={`flex items-center gap-2 ${
										activeTab === "menu"
											? "bg-green-600 hover:bg-green-700 text-white"
											: "border-green-600 text-green-600 hover:bg-green-50"
									}`}>
									<Utensils className="w-4 h-4" />
									Menu
								</Button>
							</div>
						</div>
					</div>

					{/* Content for QR access */}
					<div className="max-w-4xl mx-auto px-4 py-6">
						{activeTab === "schedule" && (
							<div className="space-y-4">
								<h2 className="text-xl font-semibold text-stone-800 mb-6 flex items-center gap-2">
									<Clock className="w-5 h-5 text-green-600" />
									Order of Events
								</h2>
								{eventSchedule.map((item, index) => (
									<Card key={index} className="bg-white/70 backdrop-blur-sm border-stone-200 hover:shadow-md transition-shadow">
										<CardContent className="p-4">
											<div className="flex flex-col sm:flex-row sm:items-center gap-3">
												<Badge variant="outline" className="border-amber-600 text-amber-700 bg-amber-50 w-fit">
													{item.time}
												</Badge>
												<p className="text-stone-700 font-medium">{item.event}</p>
											</div>
										</CardContent>
									</Card>
								))}

								{/* Additional Events */}
								<Card className="bg-green-50/70 backdrop-blur-sm border-green-200 mt-8">
									<CardHeader>
										<CardTitle className="text-green-800 text-lg">Additional Entertainment</CardTitle>
									</CardHeader>
									<CardContent className="space-y-2">
										<div className="flex items-center gap-3">
											<Badge variant="outline" className="border-green-600 text-green-700 bg-green-100">
												10 minutes
											</Badge>
											<p className="text-green-700">Video of fundraising</p>
										</div>
										<div className="flex items-center gap-3">
											<Badge variant="outline" className="border-green-600 text-green-700 bg-green-100">
												5 minutes
											</Badge>
											<p className="text-green-700">Comedian or poet</p>
										</div>
									</CardContent>
								</Card>
							</div>
						)}

						{activeTab === "menu" && (
							<div className="space-y-6">
								{/* Drinks Section */}
								<Card className="bg-white/70 backdrop-blur-sm border-stone-200">
									<CardHeader>
										<CardTitle className="flex items-center gap-2 text-stone-800">
											<Wine className="w-5 h-5 text-amber-600" />
											Drinks
										</CardTitle>
									</CardHeader>
									<CardContent className="space-y-6">
										{/* Red Wine */}
										<div>
											<h4 className="font-semibold text-red-700 mb-3">Red Wine</h4>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
												{menuItems.drinks.redWine.map((wine, index) => (
													<div key={index} className="bg-red-50 p-3 rounded-lg border border-red-100">
														<p className="text-red-800 text-sm">{wine}</p>
													</div>
												))}
											</div>
										</div>

										{/* Sparkling */}
										<div>
											<h4 className="font-semibold text-pink-700 mb-3">Sparkling</h4>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
												{menuItems.drinks.sparkling.map((drink, index) => (
													<div key={index} className="bg-pink-50 p-3 rounded-lg border border-pink-100">
														<p className="text-pink-800 text-sm">{drink}</p>
													</div>
												))}
											</div>
										</div>

										{/* White Wine */}
										<div>
											<h4 className="font-semibold text-yellow-700 mb-3">White Wine</h4>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
												{menuItems.drinks.whiteWine.map((wine, index) => (
													<div key={index} className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
														<p className="text-yellow-800 text-sm">{wine}</p>
													</div>
												))}
											</div>
										</div>

										{/* Juice */}
										<div>
											<h4 className="font-semibold text-orange-700 mb-3">Juice</h4>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
												{menuItems.drinks.juice.map((juice, index) => (
													<div key={index} className="bg-orange-50 p-3 rounded-lg border border-orange-100">
														<p className="text-orange-800 text-sm">{juice}</p>
													</div>
												))}
											</div>
										</div>
									</CardContent>
								</Card>

								{/* Desserts Section */}
								<Card className="bg-white/70 backdrop-blur-sm border-stone-200">
									<CardHeader>
										<CardTitle className="flex items-center gap-2 text-stone-800">
											<Coffee className="w-5 h-5 text-amber-600" />
											Desserts
										</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											{menuItems.desserts.map((dessert, index) => (
												<div key={index} className="bg-amber-50 p-4 rounded-lg border border-amber-100">
													<p className="text-amber-800 font-medium">{dessert}</p>
												</div>
											))}
										</div>
									</CardContent>
								</Card>

								{/* Food Section */}
								<Card className="bg-white/70 backdrop-blur-sm border-stone-200">
									<CardHeader>
										<CardTitle className="flex items-center gap-2 text-stone-800">
											<Utensils className="w-5 h-5 text-amber-600" />
											Food
										</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											{menuItems.food.map((food, index) => (
												<div key={index} className="bg-green-50 p-4 rounded-lg border border-green-100">
													<p className="text-green-800 font-medium">{food}</p>
												</div>
											))}
										</div>
									</CardContent>
								</Card>
							</div>
						)}
					</div>

					{/* Footer */}
					<div className="bg-white/80 backdrop-blur-sm border-t border-stone-200 mt-12">
						<div className="max-w-4xl mx-auto px-4 py-6 text-center">
							<p className="text-stone-600 text-sm">MaubenTech Roots • Empowering African Youth in Tech</p>
						</div>
					</div>
				</>
			)}
		</div>
	);
}
