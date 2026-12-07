const expect = require('chai').expect;
const request = require('request');

describe('Books API', function () {
  const baseUrl = 'http://localhost:3000';

  it('returns all 5 books', function (done) {
    request.get(`${baseUrl}/api/books`, function (error, response, body) {
      expect(response.statusCode).to.equal(200);
      const data = JSON.parse(body).data;
      expect(data).to.be.an('array').with.lengthOf(5);
      done();
    });
  });

  it('returns the book for a valid id', function (done) {
    request.get(`${baseUrl}/api/books/b1`, function (error, response, body) {
      expect(response.statusCode).to.equal(200);
      const data = JSON.parse(body).data;
      expect(data.title).to.equal('The Three-Body Problem');
      expect(data.price).to.equal('29.99');
      done();
    });
  });

  it('returns 404 for an unknown id', function (done) {
    request.get(`${baseUrl}/api/books/b99`, function (error, response, body) {
      expect(response.statusCode).to.equal(404);
      expect(JSON.parse(body).message).to.equal('Book not found');
      done();
    });
  });

  it('returns 404 for an id with the wrong case', function (done) {
    request.get(`${baseUrl}/api/books/B1`, function (error, response, body) {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });
});
