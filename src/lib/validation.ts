export interface Address {
    firstName: string;
    lastName: string;
    email: string;
    street: string;
    zip: string;
    city: string;
}

export const EMPTY_ADDRESS: Address = { firstName: "", lastName: "", email: "", street: "", zip: "", city: "" };

export const EXAMPLE_ADDRESS: Address = {
    firstName: "Mimi",
    lastName: "Musterkatz",
    email: "mimi@example.com",
    street: "Schnurrgasse 9",
    zip: "1010",
    city: "Wien",
};

export function validateEmail(email: string): string | null {
    if (!email.trim()) return "Gib deine E-Mail-Adresse ein.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? null : "Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: mimi@example.com";
}

export type AddressErrors = Partial<Record<keyof Address, string>>;

export function validateAddress(address: Address): AddressErrors {
    const errors: AddressErrors = {};
    if (!address.firstName.trim()) errors.firstName = "Gib deinen Vornamen ein.";
    if (!address.lastName.trim()) errors.lastName = "Gib deinen Nachnamen ein.";
    const email = validateEmail(address.email);
    if (email) errors.email = email;
    if (!address.street.trim()) errors.street = "Gib Straße und Hausnummer ein.";
    if (!/^[1-9]\d{3}$/.test(address.zip.trim())) errors.zip = "Eine österreichische PLZ hat vier Ziffern.";
    if (!address.city.trim()) errors.city = "Gib deinen Ort ein.";
    return errors;
}
