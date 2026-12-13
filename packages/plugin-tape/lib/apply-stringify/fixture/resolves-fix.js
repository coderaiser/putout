const readFile = stub().resolves(stringify({
    'client_id': 'abc',
    'refresh_token': 'xyz',
}));
