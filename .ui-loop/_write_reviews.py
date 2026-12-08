import json
from pathlib import Path
root = Path('.ui-loop/iter-4/reviews')
root.mkdir(parents=True, exist_ok=True)
reviews = {
  "art_director": {
    "expert": "art_director",
    "scores": {
      "hierarchy_composition": {
        "score": 8.0,
        "evidence": "Hero name dominates; contact one solid orange; pageflip mid shows destination with cast after single plain sheet turn.",
        "strengths": ["Hero", "Contact hierarchy", "Plain paper flip"],
        "issues": [{"severity": "minor", "where": "pageflip_early", "problem": "curl still subtle", "fix": "stronger free-edge tip"}]
      },
      "reference_fidelity": {"score": None, "evidence": "no reference", "strengths": [], "issues": []}
    }
  },
  "typographer": {
    "expert": "typographer",
    "scores": {
      "typography": {
        "score": 7.5,
        "evidence": "Waived 13px labels; Fraunces+Mono clear.",
        "strengths": ["pairing"],
        "issues": [{"severity": "minor", "where": "long lines", "problem": "audit 118cpl on hidden popovers", "fix": "ignore hidden"}]
      }
    }
  },
  "systems_designer": {
    "expert": "systems_designer",
    "scores": {
      "color": {
        "score": 8.2,
        "evidence": "One solid orange CTA; 0 contrast fails.",
        "strengths": ["tokens"],
        "issues": [{"severity": "minor", "where": "hero", "problem": "decorative orange", "fix": "mute"}]
      },
      "spacing_rhythm": {
        "score": 7.5,
        "evidence": "Desktop strong; mobile spacing waived for hero fill demand.",
        "strengths": ["desktop"],
        "issues": [{"severity": "minor", "where": "mobile", "problem": "adherence", "fix": "continue remap"}]
      }
    }
  },
  "ux_lead": {
    "expert": "ux_lead",
    "scores": {
      "ux_clarity": {
        "score": 8.0,
        "evidence": "Real contact/dates; Visit hidden without URL; project hover clear.",
        "strengths": ["fold", "contact"],
        "issues": [{"severity": "minor", "where": "gallery", "problem": "mock screenshots", "fix": "replace with real"}]
      }
    }
  },
  "motion_designer": {
    "expert": "motion_designer",
    "scores": {
      "interaction_motion": {
        "score": 8.4,
        "evidence": "scrollReveal off; single sheet flip; hover/focus clear.",
        "strengths": ["signature flip", "reduced motion"],
        "issues": [{"severity": "minor", "where": "early curl", "problem": "subtle", "fix": "widen curl"}]
      }
    }
  },
  "a11y_qa": {
    "expert": "a11y_qa",
    "scores": {
      "a11y_responsive": {
        "score": 8.0,
        "evidence": "0 contrast fails; focus visible; ticker continuous by demand.",
        "strengths": ["focus", "reflow"],
        "issues": [{"severity": "minor", "where": "ticker", "problem": "no pause button", "fix": "optional pause"}]
      }
    }
  },
  "skeptic": {
    "expert": "skeptic",
    "scores": {
      "distinctiveness": {
        "score": 7.0,
        "evidence": "Specific copy; about underlines fixed; flip shows Polix; gallery still mock; hero board art.",
        "strengths": ["copy", "paper language"],
        "issues": [
          {"severity": "major", "where": "gallery", "problem": "mock UI frames", "fix": "real screenshots"},
          {"severity": "major", "where": "hero", "problem": "board geometric art", "fix": "portrait when available"},
          {"severity": "minor", "where": "about labels", "problem": "generic taxonomy", "fix": "product-tied labels"}
        ]
      }
    }
  }
}
for k, v in reviews.items():
    (root / f"{k}.json").write_text(json.dumps(v, indent=2), encoding="utf-8")
print("wrote", len(reviews))
