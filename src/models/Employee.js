export default class Employee {
  constructor(id, name, position, baseSalary, allowance, deduction, nik, email, phone, joinDate, department) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.baseSalary = Number(baseSalary) || 0;
    this.allowance = Number(allowance) || 0;
    this.deduction = Number(deduction) || 0;
    this.nik = nik || '';
    this.email = email || '';
    this.phone = phone || '';
    this.joinDate = joinDate || '';
    this.department = department || '';
  }

  calculateNetSalary() {
    return this.baseSalary + this.allowance - this.deduction;
  }

  // Optional: A helper method for formatting
  getFormattedSalary() {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(this.calculateNetSalary());
  }
}
