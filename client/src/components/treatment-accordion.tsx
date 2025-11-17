import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Beaker, Leaf, Shield, Clock } from "lucide-react";
import type { TreatmentStep } from "@shared/schema";

interface TreatmentAccordionProps {
  treatments: TreatmentStep[];
}

export function TreatmentAccordion({ treatments }: TreatmentAccordionProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "chemical":
        return Beaker;
      case "organic":
        return Leaf;
      case "preventive":
        return Shield;
      default:
        return Shield;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "chemical":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "organic":
        return "bg-primary/10 text-primary border-primary/20";
      case "preventive":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (treatments.length === 0) {
    return null;
  }

  return (
    <Accordion type="single" collapsible className="w-full">
      {treatments.map((treatment, index) => {
        const Icon = getIcon(treatment.type);
        return (
          <AccordionItem key={index} value={`item-${index}`} data-testid={`accordion-treatment-${index}`}>
            <AccordionTrigger className="hover:no-underline" data-testid={`trigger-treatment-${index}`}>
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{treatment.title}</div>
                  <Badge variant="outline" className={`${getTypeColor(treatment.type)} mt-1`}>
                    {treatment.type}
                  </Badge>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-muted-foreground leading-relaxed mb-3">
                {treatment.description}
              </p>
              {treatment.duration && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Duration: {treatment.duration}</span>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
