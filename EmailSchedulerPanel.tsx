"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar, Mail, Trash2, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface ScheduledEmail {
  id: string;
  senderEmail: string;
  recipients: string[];
  subject: string;
  message: string;
  scheduleDate: string;
  scheduleTime: string;
  status: "pending" | "sent";
  createdAt: string;
}

export function EmailSchedulerPanel() {
  const [emails, setEmails] = useState<ScheduledEmail[]>([]);
  const [formData, setFormData] = useState({
    senderEmail: "",
    recipientsList: "",
    subject: "",
    message: "",
    scheduleDate: "",
    scheduleTime: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("scheduledEmails");
    if (saved) {
      setEmails(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("scheduledEmails", JSON.stringify(emails));
  }, [emails]);

  const scheduleEmail = () => {
    if (
      !formData.senderEmail ||
      !formData.recipientsList ||
      !formData.subject ||
      !formData.scheduleDate ||
      !formData.scheduleTime
    ) {
      return;
    }

    const recipients = formData.recipientsList
      .split(/[\n,;]/)
      .map((email) => email.trim())
      .filter((email) => email.length > 0);

    const senderEmails = emails.filter(
      (email) => email.senderEmail === formData.senderEmail
    );

    if (senderEmails.length >= 50) {
      alert(
        "This sender account has reached the limit of 50 scheduled emails. Please use a different sender email."
      );
      return;
    }

    const newEmail: ScheduledEmail = {
      id: Date.now().toString(),
      senderEmail: formData.senderEmail,
      recipients,
      subject: formData.subject,
      message: formData.message,
      scheduleDate: formData.scheduleDate,
      scheduleTime: formData.scheduleTime,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setEmails([newEmail, ...emails]);
    setFormData({
      senderEmail: formData.senderEmail,
      recipientsList: "",
      subject: "",
      message: "",
      scheduleDate: "",
      scheduleTime: "",
    });
  };

  const deleteEmail = (id: string) => {
    setEmails(emails.filter((e) => e.id !== id));
  };

  const getSenderEmailCount = (senderEmail: string) => {
    return emails.filter((e) => e.senderEmail === senderEmail).length;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Email Scheduler</h2>
        <p className="text-zinc-400">Schedule bulk emails with smart sender rotation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Mail size={20} />
            Schedule New Email
          </h3>

          <div className="space-y-4">
            <div>
              <Label>Sender Email</Label>
              <Input
                type="email"
                placeholder="sender@example.com"
                value={formData.senderEmail}
                onChange={(e) =>
                  setFormData({ ...formData, senderEmail: e.target.value })
                }
                className="bg-zinc-950 border-zinc-800 mt-1"
              />
              {formData.senderEmail && (
                <p className="text-xs text-zinc-400 mt-1">
                  {getSenderEmailCount(formData.senderEmail)}/50 emails scheduled from
                  this account
                </p>
              )}
            </div>

            <div>
              <Label>Recipients (comma or line separated)</Label>
              <Textarea
                placeholder="recipient1@example.com&#10;recipient2@example.com&#10;recipient3@example.com"
                value={formData.recipientsList}
                onChange={(e) =>
                  setFormData({ ...formData, recipientsList: e.target.value })
                }
                className="bg-zinc-950 border-zinc-800 mt-1 resize-none"
                rows={4}
              />
              {formData.recipientsList && (
                <p className="text-xs text-zinc-400 mt-1">
                  {
                    formData.recipientsList
                      .split(/[\n,;]/)
                      .filter((e) => e.trim().length > 0).length
                  }{" "}
                  recipients
                </p>
              )}
            </div>

            <div>
              <Label>Subject</Label>
              <Input
                placeholder="Email subject..."
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="bg-zinc-950 border-zinc-800 mt-1"
              />
            </div>

            <div>
              <Label>Message</Label>
              <Textarea
                placeholder="Email message..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="bg-zinc-950 border-zinc-800 mt-1 resize-none"
                rows={5}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Schedule Date</Label>
                <Input
                  type="date"
                  value={formData.scheduleDate}
                  onChange={(e) =>
                    setFormData({ ...formData, scheduleDate: e.target.value })
                  }
                  className="bg-zinc-950 border-zinc-800 mt-1"
                />
              </div>
              <div>
                <Label>Schedule Time</Label>
                <Input
                  type="time"
                  value={formData.scheduleTime}
                  onChange={(e) =>
                    setFormData({ ...formData, scheduleTime: e.target.value })
                  }
                  className="bg-zinc-950 border-zinc-800 mt-1"
                />
              </div>
            </div>

            <Button
              onClick={scheduleEmail}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
            >
              <Calendar size={20} className="mr-2" />
              Schedule Email
            </Button>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-4 bg-zinc-900 border-zinc-800">
            <h3 className="text-lg font-bold mb-2">Scheduled Emails</h3>
            <p className="text-sm text-zinc-400">
              {emails.length} email{emails.length !== 1 ? "s" : ""} scheduled
            </p>
          </Card>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            <AnimatePresence>
              {emails.map((email) => (
                <motion.div
                  key={email.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                >
                  <Card className="p-6 bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            className={
                              email.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-500"
                                : "bg-green-500/20 text-green-500"
                            }
                          >
                            {email.status}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Users size={12} className="mr-1" />
                            {email.recipients.length} recipients
                          </Badge>
                        </div>
                        <h4 className="font-bold mb-1">{email.subject}</h4>
                        <p className="text-xs text-zinc-400 mb-2">
                          From: {email.senderEmail}
                        </p>
                      </div>
                      <Button
                        onClick={() => deleteEmail(email.id)}
                        size="sm"
                        variant="ghost"
                        className="text-zinc-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>

                    <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
                      {email.message}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-zinc-500 pt-4 border-t border-zinc-800">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {email.scheduleDate}
                      </div>
                      <div>{email.scheduleTime}</div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {emails.length === 0 && (
              <Card className="p-12 bg-zinc-900 border-zinc-800 text-center">
                <Mail size={48} className="mx-auto mb-4 text-zinc-700" />
                <p className="text-zinc-400">
                  No scheduled emails yet. Create your first campaign!
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
