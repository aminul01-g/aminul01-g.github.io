export type EvidenceVisual =
  | {
      kind: 'metrics';
      eyebrow: string;
      title: string;
      caption: string;
      metrics: { value: string; label: string; href?: string }[];
    }
  | {
      kind: 'services';
      eyebrow: string;
      title: string;
      caption: string;
      services: string[];
      resilience: { value: string; label: string };
    }
  | {
      kind: 'routes';
      eyebrow: string;
      title: string;
      caption: string;
      routes: string[];
      index: { label: string; value: string }[];
    }
  | {
      kind: 'gates';
      eyebrow: string;
      title: string;
      caption: string;
      gates: string[];
      clients: string[];
    }
  | {
      kind: 'weights';
      eyebrow: string;
      title: string;
      caption: string;
      weights: { label: string; value: number }[];
      result: { value: string; label: string };
      sample: { value: string; label: string };
      tests: { value: string; label: string };
    }
  | {
      kind: 'signals';
      eyebrow: string;
      title: string;
      caption: string;
      method: string[];
      outputs: string[];
    };
