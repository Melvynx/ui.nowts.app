"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  getInputFieldProps,
  useForm,
} from "@/registry/nowts/components/tanstack-form";
import { toast } from "sonner";
import { z } from "zod";

const newsletterSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z.string().email("Please enter a valid email address"),
});

export function TanstackFormExamples() {
  const form = useForm({
    schema: newsletterSchema,
    defaultValues: {
      name: "",
      email: "",
    },
    onSubmit: async (values) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Form submitted successfully!", {
        description: `Welcome, ${values.name}! Check your email at ${values.email}`,
      });
      form.reset();
    },
    validationMode: "onBlur",
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Newsletter Subscription</CardTitle>
      </CardHeader>
      <CardContent>
        <Form form={form} className="space-y-6">
          <FormField form={form} name="name">
            {(field) => (
              <FormItem field={field} form={form}>
                <FormLabel>Name</FormLabel>
                <Input
                  {...getInputFieldProps(field)}
                  placeholder="John Doe"
                  autoComplete="name"
                />
                <FormDescription>Enter your full name</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          </FormField>

          <FormField form={form} name="email">
            {(field) => (
              <FormItem field={field} form={form}>
                <FormLabel>Email</FormLabel>
                <Input
                  {...getInputFieldProps(field)}
                  type="email"
                  placeholder="john@example.com"
                  autoComplete="email"
                />
                <FormDescription>
                  We'll never share your email with anyone
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          </FormField>

          <div className="flex gap-2">
            <Button
              type="submit"
              className="flex-1"
              disabled={form.state.isSubmitting}
            >
              {form.state.isSubmitting ? "Subscribing..." : "Subscribe"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => form.reset()}
              disabled={form.state.isSubmitting}
            >
              Reset
            </Button>
          </div>
        </Form>
      </CardContent>
    </Card>
  );
}
