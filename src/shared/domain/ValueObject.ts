export abstract class ValueObject<T> {
  protected readonly value: T;

  constructor(value: T) {
    this.value = value;
    this.validate(value);
  }

  protected abstract validate(value: T): void;

  public getValue(): T {
    return this.value;
  }

  public equals(vo: ValueObject<T>): boolean {
    if (!(vo instanceof ValueObject)) {
      return false;
    }
    return JSON.stringify(this.value) === JSON.stringify(vo.value);
  }
}
