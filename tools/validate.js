{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://example.com/deck.schema.json",
  "title": "AI Deck Schema v1.0",
  "type": "object",
  "required": ["meta", "slides"],
  "properties": {
    "meta": {
      "type": "object",
      "required": ["title"],
      "properties": {
        "title": { "type": "string", "minLength": 1 },
        "subtitle": { "type": "string" },
        "source_refs": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["label", "ref"],
            "properties": {
              "label": { "type": "string" },
              "ref": { "type": "string" }
            },
            "additionalProperties": false
          }
        }
      },
      "additionalProperties": false
    },
    "slides": {
      "type": "array",
      "minItems": 6,
      "maxItems": 12,
      "items": { "$ref": "#/$defs/slide" }
    }
  },
  "$defs": {
    "layoutEnum": {
      "type": "string",
      "enum": [
        "MESSAGE",
        "PYRAMID",
        "DRIVER_TREE",
        "FLOW",
        "MATRIX_2X2",
        "GRID",
        "ROADMAP",
        "MATURITY",
        "BEFORE_AFTER",
        "OPTIONS",
        "HEATMAP",
        "SCORECARD"
      ]
    },
    "sourceItem": {
      "type": "object",
      "required": ["label", "ref"],
      "properties": {
        "label": { "type": "string" },
        "ref": { "type": "string" }
      },
      "additionalProperties": false
    },
    "slideBase": {
      "type": "object",
      "required": ["id", "layout", "title", "so_what", "implication", "confidence", "content"],
      "properties": {
        "id": { "type": "string", "minLength": 1 },
        "layout": { "$ref": "#/$defs/layoutEnum" },
        "title": { "type": "string", "minLength": 1 },
        "so_what": { "type": "string", "minLength": 1 },
        "implication": { "type": "string", "minLength": 1 },
        "confidence": { "type": "number", "minimum": 0, "maximum": 1 },
        "fallback": { "$ref": "#/$defs/layoutEnum" },
        "notes": { "type": "string" },
        "sources": { "type": "array", "items": { "$ref": "#/$defs/sourceItem" } },
        "content": { "type": "object" }
      }
    },

    "slide": {
      "oneOf": [
        { "$ref": "#/$defs/slideMessage" },
        { "$ref": "#/$defs/slidePyramid" },
        { "$ref": "#/$defs/slideDriverTree" },
        { "$ref": "#/$defs/slideFlow" },
        { "$ref": "#/$defs/slideMatrix2x2" },
        { "$ref": "#/$defs/slideGrid" },
        { "$ref": "#/$defs/slideRoadmap" },
        { "$ref": "#/$defs/slideMaturity" },
        { "$ref": "#/$defs/slideBeforeAfter" },
        { "$ref": "#/$defs/slideOptions" },
        { "$ref": "#/$defs/slideHeatmap" },
        { "$ref": "#/$defs/slideScorecard" }
      ]
    },

    "slideMessage": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "MESSAGE" },
            "content": {
              "type": "object",
              "required": ["arguments"],
              "properties": {
                "arguments": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 5,
                  "items": { "type": "string" }
                },
                "highlights": { "type": "array", "items": { "type": "string" } }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slidePyramid": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "PYRAMID" },
            "content": {
              "type": "object",
              "required": ["levels"],
              "properties": {
                "levels": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 4,
                  "items": {
                    "type": "object",
                    "required": ["label", "bullets"],
                    "properties": {
                      "label": { "type": "string" },
                      "bullets": {
                        "type": "array",
                        "minItems": 1,
                        "maxItems": 4,
                        "items": { "type": "string" }
                      }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideDriverTree": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "DRIVER_TREE" },
            "content": {
              "type": "object",
              "required": ["root", "drivers"],
              "properties": {
                "root": { "type": "string" },
                "drivers": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 6,
                  "items": {
                    "type": "object",
                    "required": ["label"],
                    "properties": {
                      "label": { "type": "string" },
                      "subdrivers": {
                        "type": "array",
                        "maxItems": 3,
                        "items": { "type": "string" }
                      }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideFlow": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "FLOW" },
            "content": {
              "type": "object",
              "required": ["steps"],
              "properties": {
                "steps": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 8,
                  "items": {
                    "type": "object",
                    "required": ["label"],
                    "properties": {
                      "label": { "type": "string" },
                      "desc": { "type": "string" }
                    },
                    "additionalProperties": false
                  }
                },
                "loop_back_to": { "type": "string" },
                "inputs": { "type": "array", "items": { "type": "string" } },
                "outputs": { "type": "array", "items": { "type": "string" } }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideMatrix2x2": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "MATRIX_2X2" },
            "content": {
              "type": "object",
              "required": ["x_axis", "y_axis", "quadrants"],
              "properties": {
                "x_axis": { "type": "string" },
                "y_axis": { "type": "string" },
                "quadrants": {
                  "type": "array",
                  "minItems": 4,
                  "maxItems": 4,
                  "items": {
                    "type": "object",
                    "required": ["title", "bullets"],
                    "properties": {
                      "title": { "type": "string" },
                      "bullets": {
                        "type": "array",
                        "minItems": 1,
                        "maxItems": 3,
                        "items": { "type": "string" }
                      }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideGrid": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "GRID" },
            "content": {
              "type": "object",
              "required": ["rows", "cols", "cells"],
              "properties": {
                "rows": { "type": "array", "minItems": 2, "items": { "type": "string" } },
                "cols": { "type": "array", "minItems": 2, "items": { "type": "string" } },
                "cells": {
                  "type": "array",
                  "items": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "title": { "type": "string" },
                        "bullets": { "type": "array", "maxItems": 3, "items": { "type": "string" } }
                      },
                      "additionalProperties": false
                    }
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideRoadmap": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "ROADMAP" },
            "content": {
              "type": "object",
              "required": ["phases"],
              "properties": {
                "north_star": { "type": "string" },
                "phases": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 5,
                  "items": {
                    "type": "object",
                    "required": ["label"],
                    "properties": {
                      "label": { "type": "string" },
                      "focus": { "type": "array", "maxItems": 4, "items": { "type": "string" } },
                      "deliverables": { "type": "array", "maxItems": 4, "items": { "type": "string" } }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideMaturity": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "MATURITY" },
            "content": {
              "type": "object",
              "required": ["levels"],
              "properties": {
                "current_level": { "type": "string" },
                "target_level": { "type": "string" },
                "levels": {
                  "type": "array",
                  "minItems": 4,
                  "maxItems": 5,
                  "items": {
                    "type": "object",
                    "required": ["label", "definition"],
                    "properties": {
                      "label": { "type": "string" },
                      "definition": { "type": "string" },
                      "signals": { "type": "array", "maxItems": 4, "items": { "type": "string" } }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideBeforeAfter": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "BEFORE_AFTER" },
            "content": {
              "type": "object",
              "required": ["dimensions"],
              "properties": {
                "delta_summary": { "type": "string" },
                "dimensions": {
                  "type": "array",
                  "minItems": 3,
                  "maxItems": 6,
                  "items": {
                    "type": "object",
                    "required": ["dimension", "before", "after"],
                    "properties": {
                      "dimension": { "type": "string" },
                      "before": { "type": "string" },
                      "after": { "type": "string" }
                    },
                    "additionalProperties": false
                  }
                }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideOptions": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "OPTIONS" },
            "content": {
              "type": "object",
              "required": ["criteria", "options", "recommendation"],
              "properties": {
                "criteria": { "type": "array", "minItems": 3, "maxItems": 6, "items": { "type": "string" } },
                "options": {
                  "type": "array",
                  "minItems": 2,
                  "maxItems": 4,
                  "items": {
                    "type": "object",
                    "required": ["name"],
                    "properties": {
                      "name": { "type": "string" },
                      "pros": { "type": "array", "maxItems": 4, "items": { "type": "string" } },
                      "cons": { "type": "array", "maxItems": 4, "items": { "type": "string" } },
                      "notes": { "type": "string" }
                    },
                    "additionalProperties": false
                  }
                },
                "recommendation": { "type": "string" },
                "risks": { "type": "array", "maxItems": 4, "items": { "type": "string" } }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideHeatmap": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "HEATMAP" },
            "content": {
              "type": "object",
              "required": ["rows", "cols", "values"],
              "properties": {
                "rows": { "type": "array", "minItems": 3, "items": { "type": "string" } },
                "cols": { "type": "array", "minItems": 2, "items": { "type": "string" } },
                "values": {
                  "type": "array",
                  "items": { "type": "array", "items": { "type": "integer", "minimum": 0, "maximum": 5 } }
                },
                "legend": { "type": "object" },
                "top_actions": { "type": "array", "maxItems": 3, "items": { "type": "string" } }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    },

    "slideScorecard": {
      "allOf": [
        { "$ref": "#/$defs/slideBase" },
        {
          "properties": {
            "layout": { "const": "SCORECARD" },
            "content": {
              "type": "object",
              "required": ["north_star", "metrics"],
              "properties": {
                "north_star": {
                  "type": "object",
                  "required": ["name", "definition"],
                  "properties": {
                    "name": { "type": "string" },
                    "definition": { "type": "string" }
                  },
                  "additionalProperties": false
                },
                "metrics": {
                  "type": "array",
                  "minItems": 4,
                  "maxItems": 8,
                  "items": {
                    "type": "object",
                    "required": ["name"],
                    "properties": {
                      "name": { "type": "string" },
                      "formula": { "type": "string" },
                      "target": { "type": "string" },
                      "owner": { "type": "string" }
                    },
                    "additionalProperties": false
                  }
                },
                "leading_indicators": { "type": "array", "items": { "type": "string" } },
                "lagging_indicators": { "type": "array", "items": { "type": "string" } },
                "review_cadence": { "type": "string" }
              },
              "additionalProperties": false
            }
          },
          "additionalProperties": false
        }
      ]
    }
  }
}

