window.artifactsTableData = {
  "fr": {
    "labels": {
      "type":        "Type",
      "category":    "Catégorie",
      "useGrouping": "Utiliser le regroupement",
      "clearAll":      "Tout effacer",
      "linkToSection": "Lien vers cette section",
      "headings":      "En-têtes",
      "headingsFull":  "Complets",
      "headingsTitle": "Titre",
      "headingsNone":  "Aucun"
    },
    "groupDescriptions": {
      "-dyn-capabilitystatement": "Les artefacts suivants définissent les capacités spécifiques que les différents types de systèmes sont censés posséder pour se conformer au présent guide d&#39;implémentation.  Les systèmes conformes à ce guide d&#39;implémentation sont censés déclarer leur conformité à une ou plusieurs des déclarations de capacité suivantes."
      ,"-str-logicalmodel": "Ils définissent des modèles de données qui représentent le domaine couvert par ce guide d&#39;implémentation."
      ,"-ex-example": "Il s&#39;agit d&#39;exemples d&#39;instances qui montrent à quoi peuvent ressembler les données produites et consommées par des systèmes conformes au présent guide d&#39;implémentation."
    },
    "rows": [
      { "p":1, "gid":"-dyn-capabilitystatement", "g":"Comportement: Déclarations de capacités (CapabilityStatement)", "n":"AS MSS Server CapabilityStatement", "i":"AsMssServerCapabilityStatement", "t":"CapabilityStatement", "u":"CapabilityStatement-AsMssServerCapabilityStatement.html", "r":"CapabilityStatement/AsMssServerCapabilityStatement", "d":"<p>CapabilityStatement décrivant les capacités de l'endpoint dédié à l'écriture des BAL MSSanté.</p>\n<p>Cet endpoint expose uniquement des opérations d'écriture :</p>\n<ul>\n<li><strong>PATCH FHIRPath</strong> : ajout, modification ou suppression d'un élément <code>telecom[mailbox-mss]</code> sur la ressource porteuse, identifiée soit par son ID logique, soit par son identifiant métier (conditional PATCH via <code>identifier</code>).</li>\n</ul>\n<p>La sémantique du PATCH suit la spécification <a href=\"https://hl7.org/fhir/R4/http.html#patch\">FHIR Patch</a> au format <code>application/fhir+json</code>.</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Modèles logiques", "n":"AS BAL MSS APP - Modèle logique", "i":"as-bal-mss-app", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-app.html", "r":"StructureDefinition/as-bal-mss-app", "d":"<p>Modèle logique de la boîte aux lettres MSSanté applicative (APP), rattachée à une structure (EJ ou EG).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Modèles logiques", "n":"AS BAL MSS CAB - Modèle logique", "i":"as-bal-mss-cab", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-cab.html", "r":"StructureDefinition/as-bal-mss-cab", "d":"<p>Modèle logique de la boîte aux lettres MSSanté de cabinet (CAB).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Modèles logiques", "n":"AS BAL MSS ORG - Modèle logique", "i":"as-bal-mss-org", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-org.html", "r":"StructureDefinition/as-bal-mss-org", "d":"<p>Modèle logique de la boîte aux lettres MSSanté organisationnelle (ORG), rattachée à une structure (EJ ou EG).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Modèles logiques", "n":"AS BAL MSS PER - Modèle logique", "i":"as-bal-mss-per", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-per.html", "r":"StructureDefinition/as-bal-mss-per", "d":"<p>Modèle logique de la boîte aux lettres MSSanté personnelle (PER), rattachée à un professionnel via son identifiant RPPS.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Bundle searchset BAL PER — réponse complète", "i":"mss-bundle-bal-per-full", "t":"Bundle", "u":"Bundle-mss-bundle-bal-per-full.html", "r":"Bundle/mss-bundle-bal-per-full", "d":"<p>Exemple de Bundle de type searchset retourné en réponse à : GET [base]?_type=Practitioner,PractitionerRole&amp;mailbox-mss-type=...PER. Contient l'intégralité des données des ressources.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Bundle searchset BAL PER — réponse restreinte (_elements)", "i":"mss-bundle-bal-per-elements", "t":"Bundle", "u":"Bundle-mss-bundle-bal-per-elements.html", "r":"Bundle/mss-bundle-bal-per-elements", "d":"<p>Exemple de Bundle de type searchset retourné en réponse à : GET [base]?_type=Practitioner,PractitionerRole&amp;mailbox-mss-type=...PER&amp;_elements=identifier,telecom. Seuls identifier et telecom sont présents (meta.tag SUBSETTED ajouté par le serveur).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Practitioner — BAL PER (2e praticien)", "i":"mss-practitioner-bal-per-martin", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-martin.html", "r":"Practitioner/mss-practitioner-bal-per-martin", "d":"<p>Exemple fictif de Practitioner portant une BAL MSSanté personnelle (PER).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Practitioner — BAL PER (exemple complet)", "i":"mss-practitioner-bal-per-dupont", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-dupont.html", "r":"Practitioner/mss-practitioner-bal-per-dupont", "d":"<p>Exemple fictif de Practitioner portant une BAL MSSanté personnelle (PER).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Practitioner — BAL PER (éléments restreints, 2e praticien)", "i":"mss-practitioner-bal-per-martin-elements", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-martin-elements.html", "r":"Practitioner/mss-practitioner-bal-per-martin-elements", "d":"<p>Exemple fictif illustrant la réponse avec _elements=identifier,telecom pour un 2e praticien.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Exemple: Exemples d'instances", "n":"Practitioner — BAL PER (éléments restreints, _elements=identifier,telecom)", "i":"mss-practitioner-bal-per-dupont-elements", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-dupont-elements.html", "r":"Practitioner/mss-practitioner-bal-per-dupont-elements", "d":"<p>Exemple fictif illustrant la réponse avec _elements=identifier,telecom. Le tag SUBSETTED signale que la ressource est incomplète.</p>" }
    ]
  },
  "en": {
    "labels": {
      "type":        "Type",
      "category":    "Category",
      "useGrouping": "Use grouping",
      "clearAll":      "Clear all",
      "linkToSection": "Link to this section",
      "headings":      "Headings",
      "headingsFull":  "Full",
      "headingsTitle": "Title",
      "headingsNone":  "None"
    },
    "groupDescriptions": {
      "-dyn-capabilitystatement": "The following artifacts define the specific capabilities that different types of systems are expected to have in order to comply with this implementation guide.  Systems conforming to this implementation guide are expected to declare conformance to one or more of the following capability statements."
      ,"-str-logicalmodel": "These define data models that represent the domain covered by this implementation guide in more business-friendly terms than the underlying FHIR resources."
      ,"-ex-example": "These are example instances that show what data produced and consumed by systems conforming with this implementation guide might look like."
    },
    "rows": [
      { "p":1, "gid":"-dyn-capabilitystatement", "g":"Behavior: Capability Statements", "n":"AS MSS Server CapabilityStatement", "i":"AsMssServerCapabilityStatement", "t":"CapabilityStatement", "u":"CapabilityStatement-AsMssServerCapabilityStatement.html", "r":"CapabilityStatement/AsMssServerCapabilityStatement", "d":"<p>CapabilityStatement décrivant les capacités de l'endpoint dédié à l'écriture des BAL MSSanté.</p>\n<p>Cet endpoint expose uniquement des opérations d'écriture :</p>\n<ul>\n<li><strong>PATCH FHIRPath</strong> : ajout, modification ou suppression d'un élément <code>telecom[mailbox-mss]</code> sur la ressource porteuse, identifiée soit par son ID logique, soit par son identifiant métier (conditional PATCH via <code>identifier</code>).</li>\n</ul>\n<p>La sémantique du PATCH suit la spécification <a href=\"https://hl7.org/fhir/R4/http.html#patch\">FHIR Patch</a> au format <code>application/fhir+json</code>.</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Logical Models", "n":"AS BAL MSS APP - Modèle logique", "i":"as-bal-mss-app", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-app.html", "r":"StructureDefinition/as-bal-mss-app", "d":"<p>Modèle logique de la boîte aux lettres MSSanté applicative (APP), rattachée à une structure (EJ ou EG).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Logical Models", "n":"AS BAL MSS CAB - Modèle logique", "i":"as-bal-mss-cab", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-cab.html", "r":"StructureDefinition/as-bal-mss-cab", "d":"<p>Modèle logique de la boîte aux lettres MSSanté de cabinet (CAB).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Logical Models", "n":"AS BAL MSS ORG - Modèle logique", "i":"as-bal-mss-org", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-org.html", "r":"StructureDefinition/as-bal-mss-org", "d":"<p>Modèle logique de la boîte aux lettres MSSanté organisationnelle (ORG), rattachée à une structure (EJ ou EG).</p>" },
      { "p":2, "gid":"-str-logicalmodel", "g":"Structures: Logical Models", "n":"AS BAL MSS PER - Modèle logique", "i":"as-bal-mss-per", "t":"StructureDefinition", "u":"StructureDefinition-as-bal-mss-per.html", "r":"StructureDefinition/as-bal-mss-per", "d":"<p>Modèle logique de la boîte aux lettres MSSanté personnelle (PER), rattachée à un professionnel via son identifiant RPPS.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Bundle searchset BAL PER — réponse complète", "i":"mss-bundle-bal-per-full", "t":"Bundle", "u":"Bundle-mss-bundle-bal-per-full.html", "r":"Bundle/mss-bundle-bal-per-full", "d":"<p>Exemple de Bundle de type searchset retourné en réponse à : GET [base]?_type=Practitioner,PractitionerRole&amp;mailbox-mss-type=...PER. Contient l'intégralité des données des ressources.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Bundle searchset BAL PER — réponse restreinte (_elements)", "i":"mss-bundle-bal-per-elements", "t":"Bundle", "u":"Bundle-mss-bundle-bal-per-elements.html", "r":"Bundle/mss-bundle-bal-per-elements", "d":"<p>Exemple de Bundle de type searchset retourné en réponse à : GET [base]?_type=Practitioner,PractitionerRole&amp;mailbox-mss-type=...PER&amp;_elements=identifier,telecom. Seuls identifier et telecom sont présents (meta.tag SUBSETTED ajouté par le serveur).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Practitioner — BAL PER (2e praticien)", "i":"mss-practitioner-bal-per-martin", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-martin.html", "r":"Practitioner/mss-practitioner-bal-per-martin", "d":"<p>Exemple fictif de Practitioner portant une BAL MSSanté personnelle (PER).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Practitioner — BAL PER (exemple complet)", "i":"mss-practitioner-bal-per-dupont", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-dupont.html", "r":"Practitioner/mss-practitioner-bal-per-dupont", "d":"<p>Exemple fictif de Practitioner portant une BAL MSSanté personnelle (PER).</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Practitioner — BAL PER (éléments restreints, 2e praticien)", "i":"mss-practitioner-bal-per-martin-elements", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-martin-elements.html", "r":"Practitioner/mss-practitioner-bal-per-martin-elements", "d":"<p>Exemple fictif illustrant la réponse avec _elements=identifier,telecom pour un 2e praticien.</p>" },
      { "p":3, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Practitioner — BAL PER (éléments restreints, _elements=identifier,telecom)", "i":"mss-practitioner-bal-per-dupont-elements", "t":"Practitioner", "u":"Practitioner-mss-practitioner-bal-per-dupont-elements.html", "r":"Practitioner/mss-practitioner-bal-per-dupont-elements", "d":"<p>Exemple fictif illustrant la réponse avec _elements=identifier,telecom. Le tag SUBSETTED signale que la ressource est incomplète.</p>" }
    ]
  }
};
