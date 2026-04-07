import React, { useMemo } from "react";
import { PDFViewer } from "@react-pdf/renderer";
import { useFormContext } from "react-hook-form";
import type { ResumeData } from "../schema/resumeSchema";
import { ClassicTemplate, ModernTemplate, CreativeTemplate, ProfessionalTemplate, MinimalistTemplate } from "./Templates/PDFDocument";
import { useDebounce } from "../hooks/useDebounce";

const LivePreview: React.FC = () => {
  const { watch } = useFormContext<ResumeData>();
  const data = watch();
  
  // Debounce the data by 500ms to prevent heavy re-renders
  const debouncedData = useDebounce<ResumeData>(data, 500);

  const pdfDocument = useMemo(() => {
    let TemplateComponent: React.FC<{ data: ResumeData }> = ClassicTemplate;
    if (debouncedData.template === "Modern") TemplateComponent = ModernTemplate;
    else if (debouncedData.template === "Creative") TemplateComponent = CreativeTemplate;
    else if (debouncedData.template === "Professional") TemplateComponent = ProfessionalTemplate;
    else if (debouncedData.template === "Minimalist") TemplateComponent = MinimalistTemplate;

    return <TemplateComponent data={debouncedData} />;
  }, [debouncedData]);

  return (
    <div style={{ width: '100%', height: '100%', borderRadius: '1rem', overflow: 'hidden', background: 'var(--bg-main)' }}>
      <PDFViewer style={{ width: '100%', height: '100%', border: 'none' }} showToolbar={true}>
        {pdfDocument}
      </PDFViewer>
    </div>
  );
};

export default LivePreview;
