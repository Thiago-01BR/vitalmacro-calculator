'use client';

import { useMemo, useRef, useState } from 'react';
import { AffiliateRecommendations } from '@/components/AffiliateRecommendations';
import { CalculatorForm } from '@/components/CalculatorForm';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import {
  DEFAULT_FORM_STATE,
  calculateNutrition,
  convertFormUnit,
  formatResultsForClipboard,
  validateInputs,
} from '@/lib/calculator';
import type {
  CalculatorFormState,
  MacroPreset,
  UnitSystem,
} from '@/types/calculator';

export function MacroCalculatorApp() {
  const [formState, setFormState] =
    useState<CalculatorFormState>(DEFAULT_FORM_STATE);
  const [macroPreset, setMacroPreset] = useState<MacroPreset>('balanced');
  const [copied, setCopied] = useState(false);

  const calculatorTopRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const errors = useMemo(() => validateInputs(formState), [formState]);
  const result = useMemo(
    () => calculateNutrition(formState, macroPreset),
    [formState, macroPreset]
  );

  const handleUnitChange = (nextUnit: UnitSystem) => {
    setFormState((prev) => convertFormUnit(prev, nextUnit));
  };

  const handleFieldChange = <K extends keyof CalculatorFormState>(
    field: K,
    value: CalculatorFormState[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleCalculateClick = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleReset = () => {
    setFormState(DEFAULT_FORM_STATE);
    setMacroPreset('balanced');
    setCopied(false);
    if (calculatorTopRef.current) {
      calculatorTopRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleCopyResults = async () => {
    if (!result) return;
    const summaryText = formatResultsForClipboard(formState, macroPreset, result);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="calculator" ref={calculatorTopRef} className="scroll-mt-20">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <CalculatorForm
            formState={formState}
            errors={errors}
            onUnitChange={handleUnitChange}
            onFieldChange={handleFieldChange}
            onCalculateClick={handleCalculateClick}
            onReset={handleReset}
          />
        </div>

        <div ref={resultsRef} className="scroll-mt-20 lg:col-span-7">
          <ResultsDashboard
            result={result}
            goal={formState.goal}
            unit={formState.unit}
            macroPreset={macroPreset}
            copied={copied}
            onPresetChange={setMacroPreset}
            onCopy={handleCopyResults}
            onReset={handleReset}
          />
        </div>
      </div>

      {/* Dynamic Monetization: Goal-Specific Affiliate Recommendations */}
      <AffiliateRecommendations goal={formState.goal} />
    </div>
  );
}
