import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HeroServiceForLab } from './hero.lab.service';

describe("hero service (for lab) http testing:", () => {
    let httpTesting: HttpTestingController;
    let service: HeroServiceForLab;
    const heroesUrl = 'http://localhost:3000/heroes';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });
        httpTesting = TestBed.inject(HttpTestingController);
        service = TestBed.inject(HeroServiceForLab);
    });

    it("should make a GET request to fetch hero by id and emit the returned hero", () => { 
        const fakeHero = { id: 1, name: "super man", strength: 20 };
        const heroId = 1;

        service.getHero(heroId).subscribe({
            next: (data) => {
                expect(data.id).toBe(fakeHero.id);
                expect(data.name).toBe(fakeHero.name);
                expect(data.strength).toBe(fakeHero.strength);
            }
        });

        const testRequest = httpTesting.expectOne(`${heroesUrl}/${heroId}`);
        expect(testRequest.request.method).toBe("GET");

        testRequest.flush(fakeHero);
    });

    it("should make a PUT request to update a hero and emit the updated hero", () => { 
        const heroToUpdate = { id: 1, name: "updated hero", strength: 30 };

        service.updateHero(heroToUpdate).subscribe({
            next: (data) => {
                expect(data.id).toBe(heroToUpdate.id);
                expect(data.name).toBe(heroToUpdate.name);
                expect(data.strength).toBe(heroToUpdate.strength);
            }
        });

        const testRequest = httpTesting.expectOne(`${heroesUrl}/${heroToUpdate.id}`);
        expect(testRequest.request.method).toBe("PUT");
        expect(testRequest.request.body).toEqual(heroToUpdate);

        testRequest.flush(heroToUpdate);
    });

    afterEach(() => {
        // Verify that none of the tests make any extra HTTP requests.
        httpTesting.verify();
    });
})