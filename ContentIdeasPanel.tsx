"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, MessageCircle, Music2, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface ContentIdea {
  id: number;
  text: string;
}

interface PlatformIdeas {
  platform: string;
  icon: any;
  color: string;
  ideas: ContentIdea[];
}

const ideaTemplates = [
  "Share a behind-the-scenes look at your workspace",
  "Create a tips and tricks post about your industry",
  "Share a customer success story or testimonial",
  "Post a motivational quote related to your field",
  "Share industry news or trending topics",
  "Create a how-to tutorial or guide",
  "Ask your audience an engaging question",
  "Share a before and after transformation",
  "Highlight your team members or employees",
  "Share your company's values and mission",
  "Create a poll to engage your audience",
  "Share user-generated content",
  "Post about an upcoming event or webinar",
  "Share valuable statistics or data insights",
  "Create a carousel post with multiple tips",
  "Share a day in the life content",
  "Post about your latest product or service",
  "Share educational content about your niche",
  "Create a giveaway or contest post",
  "Share milestone achievements",
];

const generateIdeas = (): ContentIdea[] => {
  const shuffled = [...ideaTemplates].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map((text, index) => ({
    id: index + 1,
    text,
  }));
};

export function ContentIdeasPanel() {
  const [platformsData, setPlatformsData] = useState<PlatformIdeas[]>([
    {
      platform: "Facebook",
      icon: Facebook,
      color: "from-blue-600 to-blue-500",
      ideas: generateIdeas(),
    },
    {
      platform: "Instagram",
      icon: Instagram,
      color: "from-pink-600 to-purple-500",
      ideas: generateIdeas(),
    },
    {
      platform: "Twitter",
      icon: Twitter,
      color: "from-sky-500 to-blue-400",
      ideas: generateIdeas(),
    },
    {
      platform: "WhatsApp",
      icon: MessageCircle,
      color: "from-green-600 to-green-500",
      ideas: generateIdeas(),
    },
    {
      platform: "TikTok",
      icon: Music2,
      color: "from-gray-800 to-gray-700",
      ideas: generateIdeas(),
    },
  ]);

  const refreshIdeas = (platformIndex: number) => {
    setPlatformsData((prev) =>
      prev.map((platform, index) =>
        index === platformIndex
          ? { ...platform, ideas: generateIdeas() }
          : platform
      )
    );
  };

  const refreshAll = () => {
    setPlatformsData((prev) =>
      prev.map((platform) => ({ ...platform, ideas: generateIdeas() }))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Content Ideas</h2>
          <p className="text-zinc-400">Daily content ideas for all your social platforms.</p>
        </div>
        <Button
          onClick={refreshAll}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
        >
          <RefreshCw size={20} className="mr-2" />
          Refresh All
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {platformsData.map((platform, platformIndex) => {
          const Icon = platform.icon;
          return (
            <motion.div
              key={platform.platform}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: platformIndex * 0.1 }}
            >
              <Card className="p-6 bg-zinc-900 border-zinc-800">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center`}
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold">{platform.platform}</h3>
                  </div>
                  <Button
                    onClick={() => refreshIdeas(platformIndex)}
                    size="sm"
                    variant="ghost"
                    className="text-zinc-400 hover:text-white"
                  >
                    <RefreshCw size={16} />
                  </Button>
                </div>

                <div className="space-y-3">
                  {platform.ideas.map((idea, ideaIndex) => (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: ideaIndex * 0.1 }}
                      className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-6 h-6 rounded-lg bg-gradient-to-br ${platform.color} flex items-center justify-center flex-shrink-0 text-sm font-bold`}
                        >
                          {idea.id}
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-300">
                          {idea.text}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
