"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, FileText, Image as ImageIcon, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FormSubmission {
  id: string;
  name: string;
  email: string;
  product: string;
  budget: string;
  submittedAt: string;
}

interface AdVariation {
  id: number;
  title: string;
  description: string;
  cta: string;
}

const mockSubmissions: FormSubmission[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john@example.com",
    product: "Premium Web Hosting",
    budget: "$500-$1000",
    submittedAt: "2024-01-15T10:30:00",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    product: "Digital Marketing Course",
    budget: "$1000-$2500",
    submittedAt: "2024-01-14T15:45:00",
  },
  {
    id: "3",
    name: "Mike Davis",
    email: "mike@example.com",
    product: "E-commerce Platform",
    budget: "$2500+",
    submittedAt: "2024-01-13T09:20:00",
  },
];

export function AdsManagerPanel() {
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [adVariations, setAdVariations] = useState<AdVariation[]>([]);

  const generateAds = (submission: FormSubmission) => {
    const variations: AdVariation[] = [
      {
        id: 1,
        title: `Transform Your Business with ${submission.product}`,
        description: `Discover how ${submission.product} can revolutionize your workflow. Limited time offer - Get started today!`,
        cta: "Get Started Now",
      },
      {
        id: 2,
        title: `${submission.product} - The Smart Choice`,
        description: `Join thousands of satisfied customers who chose ${submission.product}. Professional results, affordable pricing.`,
        cta: "Learn More",
      },
      {
        id: 3,
        title: `Unlock Success with ${submission.product}`,
        description: `Experience the power of ${submission.product}. Trusted by professionals worldwide. Special pricing available!`,
        cta: "Try It Free",
      },
      {
        id: 4,
        title: `${submission.product} - Your Growth Partner`,
        description: `Take your business to the next level with ${submission.product}. Easy setup, powerful features, amazing support.`,
        cta: "Start Free Trial",
      },
    ];

    setAdVariations(variations);
  };

  const selectSubmission = (submission: FormSubmission) => {
    setSelectedSubmission(submission);
    generateAds(submission);
  };

  const copyAdText = (variation: AdVariation) => {
    const text = `${variation.title}\n\n${variation.description}\n\n${variation.cta}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Ads Manager</h2>
        <p className="text-zinc-400">Convert form submissions into engaging ad campaigns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-4 bg-zinc-900 border-zinc-800">
            <h3 className="text-lg font-bold mb-4">Form Submissions</h3>
            <div className="space-y-3">
              {mockSubmissions.map((submission) => (
                <motion.button
                  key={submission.id}
                  onClick={() => selectSubmission(submission)}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    selectedSubmission?.id === submission.id
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                      : "bg-zinc-950 hover:bg-zinc-900 border border-zinc-800"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <p className="font-medium mb-1">{submission.name}</p>
                  <p className="text-xs text-zinc-400 mb-2">{submission.email}</p>
                  <Badge variant="outline" className="text-xs">
                    {submission.product}
                  </Badge>
                  <p className="text-xs text-zinc-500 mt-2">
                    {new Date(submission.submittedAt).toLocaleDateString()}
                  </p>
                </motion.button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {selectedSubmission ? (
            <div className="space-y-4">
              <Card className="p-6 bg-zinc-900 border-zinc-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Selected Submission</h3>
                    <p className="text-sm text-zinc-400">{selectedSubmission.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-950">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Product</p>
                    <p className="text-sm font-medium">{selectedSubmission.product}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Budget</p>
                    <p className="text-sm font-medium">{selectedSubmission.budget}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Email</p>
                    <p className="text-sm font-medium">{selectedSubmission.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Date</p>
                    <p className="text-sm font-medium">
                      {new Date(selectedSubmission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Card>

              <h3 className="text-xl font-bold flex items-center gap-2">
                <Megaphone size={24} />
                Generated Ad Variations
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence>
                  {adVariations.map((variation, index) => (
                    <motion.div
                      key={variation.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="p-6 bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500">
                            Variation {variation.id}
                          </Badge>
                          <Button
                            onClick={() => copyAdText(variation)}
                            size="sm"
                            variant="ghost"
                            className="text-zinc-400 hover:text-white"
                          >
                            <Copy size={16} />
                          </Button>
                        </div>

                        <h4 className="font-bold mb-3 text-lg">{variation.title}</h4>

                        <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                          {variation.description}
                        </p>

                        <div className="aspect-video rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-4">
                          <ImageIcon size={32} className="text-zinc-700" />
                        </div>

                        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                          {variation.cta}
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <Card className="p-12 bg-zinc-900 border-zinc-800 h-full flex items-center justify-center">
              <div className="text-center">
                <Megaphone size={48} className="mx-auto mb-4 text-zinc-700" />
                <p className="text-zinc-400">Select a form submission to generate ad variations</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
