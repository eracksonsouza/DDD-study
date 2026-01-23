import { Entity } from './entity.js';

interface StudentProps {
  name: string;
}

export class Student extends Entity<StudentProps> {
  get name(): string {
    return this.props.name;
  }
  constructor(props: StudentProps, id?: string) {
    super(props, id);
  }
}
