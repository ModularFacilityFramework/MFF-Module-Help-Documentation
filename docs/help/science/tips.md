---
title: Science tips
audience: all
updated: 23/12/2026
---

## common
- project: The Science project this work belongs to. You can choose only projects you may write in.
- project_number: The project's number, for example P-0012. It never changes, even if the title does.

## science
- projects.show_archived: Tick to include archived projects. Archived projects keep everything but are not offered in pickers.
- projects.title: A short name everyone will recognise. The owner can change it later.
- projects.description: What the project is about. Optional, and can be changed later.
- projects.share_with: People or groups to share the new project with: click or drag a name into a box. Optional. Nothing is saved until Create.
- projects.items: How many jobs and records other modules have added to this project.
- projects.your_access: Owner, Admin (administrators and developers), Write (can run jobs and record work) or Read (can look only).
- project.folder: Where this project's files are kept, if your facility has set up project folders.
- items.status: The state the module gave the job or record, for example running or done.
- sharing.level: Read lets someone look at the project. Write also lets them run jobs and record work in it. Each move between the boxes is saved at once.
- sharing.hand_over: Gives the project to a new owner. You stay on it with Write access.
- delete.confirm_number: Type the project number exactly to confirm. Deleting cannot be undone; files and module data are kept.
- materials.smiles: The ligand's structure as a SMILES string. Optional.
- materials.name: A short name for the ligand, for example the compound's common name. Required.
- materials.description: Anything others should know about this ligand, for example where it comes from. Optional.
- samples.component: One protein, DNA or RNA in the sample. Choose its kind, then give its name, what it does, its UniProt ID (proteins only), its kDa and how many copies are in the sample, and paste its sequence below. The sequence takes letters only; a FASTA header, spaces and numbers are ignored.
- materials.visibility: Private records can be used only in your own projects. Public records can be found and used by everyone.
- materials.in_projects: How many projects use this record. A record in use cannot be deleted.
- requests.title: The title you would like for the project. The approver may keep or change it.
- requests.purpose: A few lines on what the project is for, so the approver can decide.
- requests.group: The research group the project belongs to. Optional.
- requests.pi: Your PI or supervisor. Optional. Type a name and pick it; only PIs are offered.
- requests.status: Waiting, Approved, Declined or Cancelled.
- requests.note: An optional note to the person when you decide their request.
- samples.sample_name: A short name or acronym for the sample, for example ABC1. Required, at most 100 characters.
- samples.function: What the sample does or is for, in a few words. Optional.
- samples.source_organism: The organism the sample or its gene comes from. Optional.
- samples.expression_organism: The organism it is expressed or produced in, for example E. coli. Optional.
- samples.pis: The PIs responsible for this sample. Click a name in Not chosen to add it. Only people whose job position is PI are offered.
- samples.users: The people who work with this sample. Click a name in Not chosen to add it. Being named lets them see the sample.
- samples.visibility: Private: the people who can see the sample's project, and those named on it. Public: everyone with the Samples page can see it, read only; they cannot change it.
- samples.project: The project the sample belongs to. You can choose projects you have Write access to.
- samples.immediate_source_organism: The organism the material was taken from just before this sample was made. Optional.
- samples.components: The proteins, DNA and RNA in the sample. Add them with + Protein, + DNA or + RNA. Ligands are in the Materials tab.
- samples.model: A homology model for a protein, available after the sample is saved. Find online reads the AlphaFold DB by the UniProt ID; if there is none, Calculate with ABCFold starts a job in the sample's project.
- samples.symmetry: The possible symmetry of the sample, for cryo-EM: C1 to C8, D2 to D8, T, O or I.
- samples.assembly_size_angstrom: The size of the assembly, in Angstrom.
- samples.nomenclature_override: A name for the assembly that you type yourself. It replaces the term CryoEM works out from the components, such as homodimer or A2B1. Leave it empty to use the worked-out name.
- samples.construct_notes: Notes about the construct.
- samples.buffer: The buffer the sample is in.
- samples.ph: The pH of the buffer.
- samples.quantity: How much sample there is.
- samples.quantity_unit: The unit of the quantity.
- samples.concentration: The concentration of the sample.
- samples.concentration_unit: The unit of the concentration.
- samples.leftover: What should happen to what is left of the sample: removed by the user, or stored at -80 C.
- samples.leftover_notes: Notes on what is left of the sample.
- samples.tundra_expectation: What you expect from screening on the Tundra (cryo-EM).
- samples.scientific_question: What you want to find out with this sample.
- samples.hazards: Biological, chemical, radiological or non-hazardous. Non-hazardous excludes the others. This is the health and safety declaration Diamond asks for.
- samples.sample_type: The type of the sample, for the safety declaration.
- samples.holder: What the sample is held in, for example a cryo-EM grid.
- samples.hazard_group: The hazard group, 1 to 4.
- samples.containment_level: The containment level, CL1 to CL4.
- samples.specific_hazards: Any specific hazards of the sample.
- samples.control_measures: How the hazards are controlled.
