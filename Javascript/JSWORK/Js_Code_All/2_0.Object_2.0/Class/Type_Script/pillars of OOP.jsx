3. The four pillars of OOP









1. Encapsulation
Keep data and methods together, and control access using private, public, and protected.
class BankAccount {
  private balance = 1000;

  getBalance() {
    return this.balance;
  }
}