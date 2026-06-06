import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  // सुरुवातीला साईडबार ओपन असेल (false म्हणजे collapsed नाही)
  private isCollapsed = new BehaviorSubject<boolean>(false);
  isCollapsed$ = this.isCollapsed.asObservable();

  // हे फंक्शन साईडबारची स्थिती बदलेल (ओपन असेल तर क्लोज, क्लोज असेल तर ओपन)
  toggleSidebar() {
    this.isCollapsed.next(!this.isCollapsed.value);
  }
}