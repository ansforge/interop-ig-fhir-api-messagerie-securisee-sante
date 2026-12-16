# Bundle searchset BAL PER — réponse restreinte (_elements) - API Messagerie Sécurisée de Santé (MSSanté) v0.1.0

## Exemple Bundle: Bundle searchset BAL PER — réponse restreinte (_elements)



## Resource Content

```json
{
  "resourceType" : "Bundle",
  "id" : "mss-bundle-bal-per-elements",
  "type" : "searchset",
  "total" : 2,
  "link" : [{
    "relation" : "self",
    "url" : "[base]?_type=Practitioner,PractitionerRole&mailbox-mss-type=https://mos.esante.gouv.fr/NOS/TRE_R256-TypeMessagerie/FHIR/TRE-R256-TypeMessagerie|PER&_elements=identifier,telecom"
  }],
  "entry" : [{
    "fullUrl" : "https://gateway.api.esante.gouv.fr/fhir/v1/Practitioner/mss-practitioner-bal-per-dupont-elements",
    "resource" : {
      "resourceType" : "Practitioner",
      "id" : "mss-practitioner-bal-per-dupont-elements",
      "meta" : {
        "lastUpdated" : "2025-11-04T09:12:00.000+01:00",
        "tag" : [{
          "system" : "http://terminology.hl7.org/CodeSystem/v3-ObservationValue",
          "code" : "SUBSETTED"
        }]
      },
      "text" : {
        "status" : "generated",
        "div" : "<div xmlns=\"http://www.w3.org/1999/xhtml\"><div xml:lang=\"fr\" lang=\"fr\"><hr/><p><b>French</b></p><hr/><a name=\"Practitioner_mss-practitioner-bal-per-dupont-elements\"> </a><p class=\"res-header-id\"><b>Narratif généré : Praticien mss-practitioner-bal-per-dupont-elements</b></p><a name=\"mss-practitioner-bal-per-dupont-elements\"> </a><a name=\"hcmss-practitioner-bal-per-dupont-elements\"> </a><div style=\"display: inline-block; background-color: #fbffeb; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Dernière mise à jour : 2025-11-04 09:12:00+0100</p><p style=\"margin-bottom: 0px\">Balise: <a href=\"http://terminology.hl7.org/7.5.0/CodeSystem-v3-ObservationValue.html\">subsetted (Détails : code ObservationValue SUBSETTED = 'subsetted')</a></p></div><p style=\"border: 1px #661aff solid; background-color: #e6e6ff; padding: 10px;\">Anonymous Practitioner (urn:oid:1.2.250.1.71.4.2.1#810003456789 (use: official))</p><hr/><table class=\"grid\"><tr><td style=\"background-color: #f3f5da\" title=\"Ways to contact the Practitioner\">Coordonnées</td><td colspan=\"3\"><a href=\"mailto:jean-marie.dupont@infirmier.mssante.fr\">jean-marie.dupont@infirmier.mssante.fr</a></td></tr></table></div></div>"
      },
      "identifier" : [{
        "use" : "official",
        "system" : "urn:oid:1.2.250.1.71.4.2.1",
        "value" : "810003456789"
      }],
      "telecom" : [{
        "extension" : [{
          "extension" : [{
            "url" : "type",
            "valueCodeableConcept" : {
              "coding" : [{
                "system" : "https://mos.esante.gouv.fr/NOS/TRE_R257-TypeBAL/FHIR/TRE-R257-TypeBAL",
                "code" : "PER"
              }]
            }
          },
          {
            "url" : "listeRouge",
            "valueBoolean" : false
          }],
          "url" : "https://interop.esante.gouv.fr/ig/fhir/annuaire/StructureDefinition/as-ext-mailbox-mss-metadata"
        }],
        "system" : "email",
        "value" : "jean-marie.dupont@infirmier.mssante.fr",
        "use" : "work"
      }]
    },
    "search" : {
      "mode" : "match"
    }
  },
  {
    "fullUrl" : "https://gateway.api.esante.gouv.fr/fhir/v1/Practitioner/mss-practitioner-bal-per-martin-elements",
    "resource" : {
      "resourceType" : "Practitioner",
      "id" : "mss-practitioner-bal-per-martin-elements",
      "meta" : {
        "lastUpdated" : "2025-10-17T14:30:00.000+02:00",
        "tag" : [{
          "system" : "http://terminology.hl7.org/CodeSystem/v3-ObservationValue",
          "code" : "SUBSETTED"
        }]
      },
      "text" : {
        "status" : "generated",
        "div" : "<div xmlns=\"http://www.w3.org/1999/xhtml\"><div xml:lang=\"fr\" lang=\"fr\"><hr/><p><b>French</b></p><hr/><a name=\"Practitioner_mss-practitioner-bal-per-martin-elements\"> </a><p class=\"res-header-id\"><b>Narratif généré : Praticien mss-practitioner-bal-per-martin-elements</b></p><a name=\"mss-practitioner-bal-per-martin-elements\"> </a><a name=\"hcmss-practitioner-bal-per-martin-elements\"> </a><div style=\"display: inline-block; background-color: #fbffeb; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Dernière mise à jour : 2025-10-17 14:30:00+0200</p><p style=\"margin-bottom: 0px\">Balise: <a href=\"http://terminology.hl7.org/7.5.0/CodeSystem-v3-ObservationValue.html\">subsetted (Détails : code ObservationValue SUBSETTED = 'subsetted')</a></p></div><p style=\"border: 1px #661aff solid; background-color: #e6e6ff; padding: 10px;\">Anonymous Practitioner (urn:oid:1.2.250.1.71.4.2.1#810007654321 (use: official))</p><hr/><table class=\"grid\"><tr><td style=\"background-color: #f3f5da\" title=\"Ways to contact the Practitioner\">Coordonnées</td><td colspan=\"3\"><a href=\"mailto:sophie.martin@medecin.mssante.fr\">sophie.martin@medecin.mssante.fr</a></td></tr></table></div></div>"
      },
      "identifier" : [{
        "use" : "official",
        "system" : "urn:oid:1.2.250.1.71.4.2.1",
        "value" : "810007654321"
      }],
      "telecom" : [{
        "extension" : [{
          "extension" : [{
            "url" : "type",
            "valueCodeableConcept" : {
              "coding" : [{
                "system" : "https://mos.esante.gouv.fr/NOS/TRE_R257-TypeBAL/FHIR/TRE-R257-TypeBAL",
                "code" : "PER"
              }]
            }
          },
          {
            "url" : "listeRouge",
            "valueBoolean" : false
          }],
          "url" : "https://interop.esante.gouv.fr/ig/fhir/annuaire/StructureDefinition/as-ext-mailbox-mss-metadata"
        }],
        "system" : "email",
        "value" : "sophie.martin@medecin.mssante.fr",
        "use" : "work"
      }]
    },
    "search" : {
      "mode" : "match"
    }
  }]
}

```
