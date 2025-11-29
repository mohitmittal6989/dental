
export const RCT_IMAGE = 'https://images.unsplash.com/photo-1764327887826-8292cd369fc3?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'; // Root Canal Treatment Illustration
export const RERCT_IMAGE = 'https://images.unsplash.com/photo-1764327887806-078573159ecc?q=80&w=2011&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'; 

export const treatmentData = [
    {
        title: "Root Canal Treatment",
        description: "Ideal for infected or damaged tooth",
        types: [
            'Root Canal Treatment',
            'Split RCT',
            'Split RCT with rubber dam',
            'Split RCT with laser',
        ],
        price: "19,999",
        imageSrc: RCT_IMAGE,
        altText: "Diagram of Root Canal Treatment"
    },
    {
        title: "Re-Root Canal Treatment",
        description: "Ideal issues that persist or recur after an initial root canal treatment",
        types: [
            'Re-RCT with rubber dam',
            'Re-RCT laser specialist',
            'e-RCT with retrieval of old RCT filling',
        ],
        price: "19,999",
        imageSrc: RERCT_IMAGE,
        altText: "Diagram of Re-Root Canal Treatment"
    }
];