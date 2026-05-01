import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Status } from "./status";
import { By } from "@angular/platform-browser";

describe('Status component', () => {
  let fixture: ComponentFixture<Status>;
  let component: Status;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Status]
    });

    fixture = TestBed.createComponent(Status);
    component = fixture.componentInstance;
  });

  it('should render initial status as "♥ 0" and button not liked', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const button = fixture.debugElement.query(By.css('#statusBtn'));
    const spans = button.nativeElement.querySelectorAll('span');

    // Check initial status is 0
    expect(component.status()).toBe(0);
    expect(spans[1].textContent.trim()).toBe("0");

    // Check button is not liked (no 'liked' class)
    expect(component.isLiked()).toBe(false);
    expect(button.nativeElement.classList.contains('liked')).toBe(false);
  });

  it('should increment status to 1 and mark button as liked when clicked once', async () => {
    fixture.detectChanges();
    
    const button = fixture.debugElement.query(By.css('#statusBtn'));
    
    // Click button once
    button.triggerEventHandler('click');
    fixture.detectChanges();
    await fixture.whenStable();

    const spans = button.nativeElement.querySelectorAll('span');

    // Check status is incremented to 1
    expect(component.status()).toBe(1);
    expect(spans[1].textContent.trim()).toBe("1");

    // Check button is liked (has 'liked' class)
    expect(component.isLiked()).toBe(true);
    expect(button.nativeElement.classList.contains('liked')).toBe(true);
  });

  it('should decrement status back to 0 and remove liked class when clicked twice', async () => {
    fixture.detectChanges();
    
    const button = fixture.debugElement.query(By.css('#statusBtn'));
    
    // Click button twice
    button.triggerEventHandler('click');
    fixture.detectChanges();
    button.triggerEventHandler('click');
    fixture.detectChanges();
    await fixture.whenStable();

    const spans = button.nativeElement.querySelectorAll('span');

    // Check status is back to 0
    expect(component.status()).toBe(0);
    expect(spans[1].textContent.trim()).toBe("0");

    // Check button is not liked (no 'liked' class)
    expect(component.isLiked()).toBe(false);
    expect(button.nativeElement.classList.contains('liked')).toBe(false);
  });
});
