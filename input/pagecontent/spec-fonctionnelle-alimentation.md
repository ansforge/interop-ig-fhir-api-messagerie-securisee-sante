<div style="background-color: #fff9e6; border-left: 4px solid #ff9800; padding: 10px; width: 65%">
Cette page s'adresse à tous les profils. Elle décrit les données associées à chaque type de BAL MSSanté.
</div>

### Vue d'ensemble des données

Le tableau ci-dessous récapitule l'ensemble des données portées par une BAL selon son type :

| Donnée | PER | ORG | APP | CAB |
|--------|:---:|:---:|:---:|:---:|
| Identifiant PP (RPPS) | X | | | X |
| Identifiant national de structure | | X | X | |
| Adresse BAL | X | X | X | X |
| Type de BAL | X | X | X | X |
| Liste rouge | X | X | X | X |
| BAL préférentielle | X | X | X | X |
| Description | X | X | X | X |
| Service de rattachement | | X | X | |
| Responsable | | X | X | |

<blockquote class="stu-note">
<p>Le **discriminant** d'une BAL est son adresse mail, qui l'identifie de façon unique au sein de son porteur.</p>
<p>La **BAL préférentielle** peut être désignée parmi plusieurs BAL d'un même porteur (1 = priorité la plus haute).</p>
<p>L'adresse et le type d'une BAL ne sont **pas modifiables** après création.</p>

</blockquote>

---

### BAL personnelle (PER)

[Modèle logique AS BAL MSS PER](StructureDefinition-as-bal-mss-per.html)

Une BAL PER est attachée à l'identité d'un professionnel de santé, identifié par son numéro RPPS. Elle lui appartient en propre, indépendamment de toute structure d'exercice.

| Donnée | Card. | Description |
|--------|-------|-------------|
| Adresse BAL | 1..1 | Adresse de messagerie MSSanté |
| Identifiant PP | 1..1 | Identifiant national du professionnel de santé (RPPS) |
| Type de BAL | 1..1 | Type de la BAL (`PER`), porté par l'extension `as-ext-mailbox-mss-metadata.extension:type` (TRE-R257-TypeBAL) |
| Liste rouge | 0..1 | `true` : la BAL ne doit pas être publiée |
| BAL préférentielle | 0..1 | Rang de priorité de la BAL parmi celles du porteur (`ContactPoint.rank`, 1 = priorité la plus haute) |
| Usage | 0..1 | Usage de la BAL (`ContactPoint.use`) : `work` recommandé pour une BAL active, voir [Usage de ContactPoint.use](spec-technique-intro.html#usage-de-contactpointuse) |
| Description | 0..1 | Description fonctionnelle de la BAL |

---

### BAL organisationnelle (ORG)

[Modèle logique AS BAL MSS ORG](StructureDefinition-as-bal-mss-org.html)

Une BAL ORG est rattachée à une structure de santé (entité juridique ou entité géographique). Elle représente une boîte aux lettres fonctionnelle d'une organisation (ex. service hospitalier, cabinet de groupe).

| Donnée | Card. | Description |
|--------|-------|-------------|
| Adresse BAL | 1..1 | Adresse de messagerie MSSanté |
| Identifiant national de structure | 1..1 | Identifiant de la structure porteuse (EJ ou EG) |
| Type de BAL | 1..1 | Type de la BAL (`ORG`), porté par l'extension `as-ext-mailbox-mss-metadata.extension:type` (TRE-R257-TypeBAL) |
| Liste rouge | 0..1 | `true` : la BAL ne doit pas être publiée |
| BAL préférentielle | 0..1 | Rang de priorité de la BAL parmi celles du porteur (`ContactPoint.rank`, 1 = priorité la plus haute) |
| Usage | 0..1 | Usage de la BAL (`ContactPoint.use`) : `work` recommandé pour une BAL active, voir [Usage de ContactPoint.use](spec-technique-intro.html#usage-de-contactpointuse) |
| Description | 0..1 | Description fonctionnelle de la BAL |
| Service de rattachement | 0..1 | Nom et description du service de rattachement |
| Responsable | 0..1 | Coordonnées de la ou des personnes responsables au niveau opérationnel |

---

### BAL applicative (APP)

[Modèle logique AS BAL MSS APP](StructureDefinition-as-bal-mss-app.html)

Une BAL APP est également rattachée à une structure, mais destinée à un usage applicatif (système d'information, logiciel métier). Elle partage le même modèle de données que la BAL ORG.

| Donnée | Card. | Description |
|--------|-------|-------------|
| Adresse BAL | 1..1 | Adresse de messagerie MSSanté |
| Identifiant national de structure | 1..1 | Identifiant de la structure porteuse (EJ ou EG) |
| Type de BAL | 1..1 | Type de la BAL (`APP`), porté par l'extension `as-ext-mailbox-mss-metadata.extension:type` (TRE-R257-TypeBAL) |
| Liste rouge | 0..1 | `true` : la BAL ne doit pas être publiée |
| BAL préférentielle | 0..1 | Rang de priorité de la BAL parmi celles du porteur (`ContactPoint.rank`, 1 = priorité la plus haute) |
| Usage | 0..1 | Usage de la BAL (`ContactPoint.use`) : `work` recommandé pour une BAL active, voir [Usage de ContactPoint.use](spec-technique-intro.html#usage-de-contactpointuse) |
| Description | 0..1 | Description fonctionnelle de la BAL |
| Service de rattachement | 0..1 | Nom et description du service de rattachement |
| Responsable | 0..1 | Coordonnées de la ou des personnes responsables au niveau opérationnel |

---

### BAL de cabinet (CAB)

<blockquote class="stu-note">
<p>La prise en charge des BAL CAB est en cours de travaux. Les spécifications ci-dessous sont susceptibles d'évoluer.</p>
</blockquote>

[Modèle logique AS BAL MSS CAB](StructureDefinition-as-bal-mss-cab.html)

Une BAL CAB est rattachée à un professionnel de santé, mais représente une boîte partagée au niveau d'un cabinet (ex. secrétariat, cabinet de groupe). Contrairement à la BAL PER, elle n'est pas strictement personnelle.

| Donnée | Card. | Description |
|--------|-------|-------------|
| Adresse BAL | 1..1 | Adresse de messagerie MSSanté |
| Identifiant PP | 1..1 | Identifiant national du professionnel de santé (RPPS) |
| Type de BAL | 1..1 | Type de la BAL (`CAB`), porté par l'extension `as-ext-mailbox-mss-metadata.extension:type` (TRE-R257-TypeBAL) |
| Liste rouge | 0..1 | `true` : la BAL ne doit pas être publiée |
| BAL préférentielle | 0..1 | Rang de priorité de la BAL parmi celles du porteur (`ContactPoint.rank`, 1 = priorité la plus haute) |
| Usage | 0..1 | Usage de la BAL (`ContactPoint.use`) : `work` recommandé pour une BAL active, voir [Usage de ContactPoint.use](spec-technique-intro.html#usage-de-contactpointuse) |
| Description | 0..1 | Description fonctionnelle de la BAL |

---

### Champs modifiables

Seules les métadonnées d'une BAL peuvent être mises à jour. L'adresse et le type sont non modifiables.

| Champ | PER | ORG | APP | CAB |
|-------|:---:|:---:|:---:|:---:|
| Liste rouge | X | X | X | X |
| BAL préférentielle | X | X | X | X |
| Description | X | X | X | X |
| Service de rattachement | | X | X | |
| Responsable | | X | X | |
