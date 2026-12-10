const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wnhzoecjiixnjwvlzsst.supabase.co';
const supabaseAnonKey = 'sb_publishable_xDU0Gy56HqGnrhdEGGs14Q_MfIJixZ5';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log('Testing Supabase connection...');

  // Test 1: Check if table exists and we can read
  console.log('\n1. Testing read from site_content table...');
  const { data, error } = await supabase
    .from('site_content')
    .select('*')
    .eq('id', 'rogerinho-show')
    .single();

  if (error) {
    console.log('   Read error:', error.message, 'Code:', error.code);
  } else {
    console.log('   Read success:', data ? 'Found record' : 'No record found');
  }

  // Test 2: Check if we can write to the table
  console.log('\n2. Testing write to site_content table...');
  const testData = {
    id: 'rogerinho-show',
    data: { test: 'test', updatedAt: new Date().toISOString() },
    updated_at: new Date().toISOString()
  };

  const { error: upsertError } = await supabase
    .from('site_content')
    .upsert(testData, { onConflict: 'id' });

  if (upsertError) {
    console.log('   Write error:', upsertError.message, 'Code:', upsertError.code);
  } else {
    console.log('   Write success!');
  }

  // Test 3: Check bucket exists and we can upload
  console.log('\n3. Testing bucket midia-rogerinho...');
  const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();

  if (bucketError) {
    console.log('   List buckets error:', bucketError.message);
  } else {
    const bucket = buckets?.find(b => b.name === 'midia-rogerinho');
    if (bucket) {
      console.log('   Bucket found:', bucket.name, 'Public:', bucket.public);
    } else {
      console.log('   Bucket midia-rogerinho NOT found!');
      console.log('   Available buckets:', buckets?.map(b => b.name).join(', '));
    }
  }

  // Test 4: Test upload to bucket
  console.log('\n4. Testing upload to bucket...');
  const testFile = new Blob(['test content'], { type: 'text/plain' });
  const testFileObj = new File([testFile], 'test.txt', { type: 'text/plain' });

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('midia-rogerinho')
    .upload('test/test.txt', testFileObj, { upsert: true });

  if (uploadError) {
    console.log('   Upload error:', uploadError.message);
  } else {
    console.log('   Upload success:', uploadData.path);

    // Test public URL
    const { data: publicUrlData } = supabase.storage
      .from('midia-rogerinho')
      .getPublicUrl(uploadData.path);
    console.log('   Public URL:', publicUrlData.publicUrl);

    // Clean up
    await supabase.storage.from('midia-rogerinho').remove(['test/test.txt']);
  }
}

testConnection().catch(console.error);