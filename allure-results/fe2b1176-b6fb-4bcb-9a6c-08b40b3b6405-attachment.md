# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-003 — Cart: add multiple products
- Location: tests/finalTask.spec.ts:132:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 20000ms
- Expected substring  -    1
+ Received string     + 3833

- Logged in as
+
+
+   IntegrityError
+        at /signup
+   UNIQUE constraint failed: website_useraccount.email
+   
+
+     
+       Request Method:
+       POST
+     
+     
+       Request URL:
+       https://automationexercise.com/signup
+     
+
+     
+       Django Version:
+       3.2.8
+     
+
+     
+       Exception Type:
+       IntegrityError
+     
+
+
+     
+       Exception Value:
+       UNIQUE constraint failed: website_useraccount.email
+     
+
+
+     
+       Exception Location:
+       /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
+     
+
+     
+       Python Executable:
+       /home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin
+     
+     
+       Python Version:
+       3.7.17
+     
+     
+       Python Path:
+       ['/home/duhds4uw5648/automation_exercise',
+  '/opt/alt/ruby27/share/passenger/helper-scripts',
+  '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip',
+  '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7',
+  '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload',
+  '/opt/alt/python37/lib64/python3.7',
+  '/opt/alt/python37/lib/python3.7',
+  '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages',
+  '/home/duhds4uw5648/automation_exercise']
+     
+     
+       Server time:
+       Mon, 06 Jul 2026 03:05:19 +0530
+     
+   
+
+
+
+
+
+
+   Traceback 
+     Switch to copy-and-paste view
+   
+   
+     
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
+           
+
+           
+             
+               
+                 
+                 
+                       def _execute(self, sql, params, *ignored_wrapper_args):
+                 
+                           self.db.validate_no_broken_transaction()
+                 
+                           with self.db.wrap_database_errors:
+                 
+                               if params is None:
+                 
+                                   # params default might be backend specific.
+                 
+                                   return self.cursor.execute(sql)
+                 
+                               else:
+                 
+                 
+               
+               
+                                 return self.cursor.execute(sql, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def _executemany(self, sql, param_list, *ignored_wrapper_args):
+                   
+                           self.db.validate_no_broken_transaction()
+                   
+                           with self.db.wrap_database_errors:
+                   
+                               return self.cursor.executemany(sql, param_list)
+                   
+                   
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     ignored_wrapper_args
+                     (False,
+  {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
+   'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
+           
+
+           
+             
+               
+                 
+                 
+                       This fixes it -- but note that if you want to use a literal "%s" in a query,
+                 
+                       you'll need to use "%%s".
+                 
+                       """
+                 
+                       def execute(self, query, params=None):
+                 
+                           if params is None:
+                 
+                               return Database.Cursor.execute(self, query)
+                 
+                           query = self.convert_query(query)
+                 
+                 
+               
+               
+                         return Database.Cursor.execute(self, query, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def executemany(self, query, param_list):
+                   
+                           query = self.convert_query(query)
+                   
+                           return Database.Cursor.executemany(self, query, param_list)
+                   
+                   
+                   
+                       def convert_query(self, query):
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     query
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (?, ?, ?, ?, '
+  '?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
+                   
+                 
+                   
+                     self
+                     <django.db.backends.sqlite3.base.SQLiteCursorWrapper object at 0x1512807db7d0>
+                   
+                 
+               
+             
+           
+         
+       
+         
+           
+           
+             The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:
+           
+         
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py, line 47, in inner
+           
+
+           
+             
+               
+                 
+                 
+                                   response = await sync_to_async(response_for_exception, thread_sensitive=False)(request, exc)
+                 
+                               return response
+                 
+                           return inner
+                 
+                       else:
+                 
+                           @wraps(get_response)
+                 
+                           def inner(request):
+                 
+                               try:
+                 
+                 
+               
+               
+                                 response = get_response(request) …
+               
+               
+                 
+                   
+                               except Exception as exc:
+                   
+                                   response = response_for_exception(request, exc)
+                   
+                               return response
+                   
+                           return inner
+                   
+                   
+                   
+                   
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     exc
+                     IntegrityError('UNIQUE constraint failed: website_useraccount.email')
+                   
+                 
+                   
+                     get_response
+                     <bound method BaseHandler._get_response of <django.core.handlers.wsgi.WSGIHandler object at 0x1512807c2c90>>
+                   
+                 
+                   
+                     request
+                     <WSGIRequest: POST '/signup'>
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py, line 181, in _get_response
+           
+
+           
+             
+               
+                 
+                 
+                   
+                 
+                           if response is None:
+                 
+                               wrapped_callback = self.make_view_atomic(callback)
+                 
+                               # If it is an asynchronous view, run it in a subthread.
+                 
+                               if asyncio.iscoroutinefunction(wrapped_callback):
+                 
+                                   wrapped_callback = async_to_sync(wrapped_callback)
+                 
+                               try:
+                 
+                 
+               
+               
+                                 response = wrapped_callback(request, *callback_args, **callback_kwargs) …
+               
+               
+                 
+                   
+                               except Exception as e:
+                   
+                                   response = self.process_exception_by_middleware(e, request)
+                   
+                                   if response is None:
+                   
+                                       raise
+                   
+                   
+                   
+                           # Complain if the view returned None (a common error).
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     callback
+                     <function signup at 0x151280798200>
+                   
+                 
+                   
+                     callback_args
+                     ()
+                   
+                 
+                   
+                     callback_kwargs
+                     {}
+                   
+                 
+                   
+                     middleware_method
+                     <bound method CsrfViewMiddleware.process_view of <django.middleware.csrf.CsrfViewMiddleware object at 0x1512807c9ad0>>
+                   
+                 
+                   
+                     request
+                     <WSGIRequest: POST '/signup'>
+                   
+                 
+                   
+                     response
+                     None
+                   
+                 
+                   
+                     self
+                     <django.core.handlers.wsgi.WSGIHandler object at 0x1512807c2c90>
+                   
+                 
+                   
+                     wrapped_callback
+                     <function signup at 0x151280798200>
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/automation_exercise/website/views.py, line 200, in signup
+           
+
+           
+             
+               
+                 
+                 
+                               state = request.POST['state']
+                 
+                               city = request.POST['city']
+                 
+                               mobile_number = request.POST['mobile_number']
+                 
+                               account = UserAccount(name=name, email=email, title=title, password=password, birth_day=days,
+                 
+                                                     birth_month=months, birth_year=years, first_name=first_name, last_name=last_name,
+                 
+                                                     company=company, address1=address1, address2=address2, country=country, state=state,
+                 
+                                                     city=city, mobile_number=mobile_number, zipcode=zipcode)
+                 
+                 
+               
+               
+                             account.save() …
+               
+               
+                 
+                   
+                               request.session['user_id'] = account.id
+                   
+                   
+                   
+                               record = EmailRecord.objects.filter(name=name, email=email, mobile_number=mobile_number)
+                   
+                               if not record:
+                   
+                                   new_record = EmailRecord(name=name, email=email, mobile_number=mobile_number)
+                   
+                                   new_record.save()
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     account
+                     <UserAccount: User1783287314600>
+                   
+                 
+                   
+                     address1
+                     'Street 123'
+                   
+                 
+                   
+                     address2
+                     ''
+                   
+                 
+                   
+                     city
+                     'TestCity'
+                   
+                 
+                   
+                     company
+                     ''
+                   
+                 
+                   
+                     country
+                     'United States'
+                   
+                 
+                   
+                     days
+                     ''
+                   
+                 
+                   
+                     email
+                     'user_1783287314600@test.com'
+                   
+                 
+                   
+                     first_name
+                     'John'
+                   
+                 
+                   
+                     form_type
+                     'create_account'
+                   
+                 
+                   
+                     last_name
+                     'Doe'
+                   
+                 
+                   
+                     mobile_number
+                     '0700000000'
+                   
+                 
+                   
+                     months
+                     ''
+                   
+                 
+                   
+                     name
+                     'User1783287314600'
+                   
+                 
+                   
+                     password
+                     'Pass_1783287314600'
+                   
+                 
+                   
+                     request
+                     <WSGIRequest: POST '/signup'>
+                   
+                 
+                   
+                     state
+                     'TestState'
+                   
+                 
+                   
+                     title
+                     ''
+                   
+                 
+                   
+                     years
+                     ''
+                   
+                 
+                   
+                     zipcode
+                     '10000'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 727, in save
+           
+
+           
+             
+               
+                 
+                 
+                                   if not field.primary_key and not hasattr(field, 'through'):
+                 
+                                       field_names.add(field.attname)
+                 
+                               loaded_fields = field_names.difference(deferred_fields)
+                 
+                               if loaded_fields:
+                 
+                                   update_fields = frozenset(loaded_fields)
+                 
+                   
+                 
+                           self.save_base(using=using, force_insert=force_insert,
+                 
+                 
+               
+               
+                                        force_update=force_update, update_fields=update_fields) …
+               
+               
+                 
+                   
+                       save.alters_data = True
+                   
+                   
+                   
+                       def save_base(self, raw=False, force_insert=False,
+                   
+                                     force_update=False, using=None, update_fields=None):
+                   
+                           """
+                   
+                           Handle the parts of saving which should be done only once per save,
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     deferred_fields
+                     set()
+                   
+                 
+                   
+                     force_insert
+                     False
+                   
+                 
+                   
+                     force_update
+                     False
+                   
+                 
+                   
+                     self
+                     <UserAccount: User1783287314600>
+                   
+                 
+                   
+                     update_fields
+                     None
+                   
+                 
+                   
+                     using
+                     'default'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 765, in save_base
+           
+
+           
+             
+               
+                 
+                 
+                               context_manager = transaction.mark_for_rollback_on_error(using=using)
+                 
+                           with context_manager:
+                 
+                               parent_inserted = False
+                 
+                               if not raw:
+                 
+                                   parent_inserted = self._save_parents(cls, using, update_fields)
+                 
+                               updated = self._save_table(
+                 
+                                   raw, cls, force_insert or parent_inserted,
+                 
+                 
+               
+               
+                                 force_update, using, update_fields, …
+               
+               
+                 
+                   
+                               )
+                   
+                           # Store the database on which the object was saved
+                   
+                           self._state.db = using
+                   
+                           # Once saved, this is no longer a to-be-added instance.
+                   
+                           self._state.adding = False
+                   
+                   
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     cls
+                     <class 'website.models.UserAccount'>
+                   
+                 
+                   
+                     context_manager
+                     <contextlib._GeneratorContextManager object at 0x15127fb6e9d0>
+                   
+                 
+                   
+                     force_insert
+                     False
+                   
+                 
+                   
+                     force_update
+                     False
+                   
+                 
+                   
+                     meta
+                     <Options for UserAccount>
+                   
+                 
+                   
+                     origin
+                     <class 'website.models.UserAccount'>
+                   
+                 
+                   
+                     parent_inserted
+                     False
+                   
+                 
+                   
+                     raw
+                     False
+                   
+                 
+                   
+                     self
+                     <UserAccount: User1783287314600>
+                   
+                 
+                   
+                     update_fields
+                     None
+                   
+                 
+                   
+                     using
+                     'default'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 868, in _save_table
+           
+
+           
+             
+               
+                 
+                 
+                                       ),
+                 
+                                   )['_order__max']
+                 
+                               fields = meta.local_concrete_fields
+                 
+                               if not pk_set:
+                 
+                                   fields = [f for f in fields if f is not meta.auto_field]
+                 
+                   
+                 
+                               returning_fields = meta.db_returning_fields
+                 
+                 
+               
+               
+                             results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw) …
+               
+               
+                 
+                   
+                               if results:
+                   
+                                   for value, field in zip(results[0], returning_fields):
+                   
+                                       setattr(self, field.attname, value)
+                   
+                           return updated
+                   
+                   
+                   
+                       def _do_update(self, base_qs, using, pk_val, values, update_fields, forced_update):
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     cls
+                     <class 'website.models.UserAccount'>
+                   
+                 
+                   
+                     fields
+                     [<django.db.models.fields.CharField: name>,
+  <django.db.models.fields.EmailField: email>,
+  <django.db.models.fields.CharField: title>,
+  <django.db.models.fields.CharField: password>,
+  <django.db.models.fields.CharField: birth_day>,
+  <django.db.models.fields.CharField: birth_month>,
+  <django.db.models.fields.CharField: birth_year>,
+  <django.db.models.fields.CharField: first_name>,
+  <django.db.models.fields.CharField: last_name>,
+  <django.db.models.fields.CharField: company>,
+  <django.db.models.fields.TextField: address1>,
+  <django.db.models.fields.TextField: address2>,
+  <django.db.models.fields.CharField: country>,
+  <django.db.models.fields.CharField: state>,
+  <django.db.models.fields.CharField: city>,
+  <django.db.models.fields.CharField: mobile_number>,
+  <django.db.models.fields.CharField: zipcode>,
+  <django.db.models.fields.DateTimeField: created_at>,
+  <django.db.models.fields.DateTimeField: updated_at>]
+                   
+                 
+                   
+                     force_insert
+                     False
+                   
+                 
+                   
+                     force_update
+                     False
+                   
+                 
+                   
+                     meta
+                     <Options for UserAccount>
+                   
+                 
+                   
+                     non_pks
+                     [<django.db.models.fields.CharField: name>,
+  <django.db.models.fields.EmailField: email>,
+  <django.db.models.fields.CharField: title>,
+  <django.db.models.fields.CharField: password>,
+  <django.db.models.fields.CharField: birth_day>,
+  <django.db.models.fields.CharField: birth_month>,
+  <django.db.models.fields.CharField: birth_year>,
+  <django.db.models.fields.CharField: first_name>,
+  <django.db.models.fields.CharField: last_name>,
+  <django.db.models.fields.CharField: company>,
+  <django.db.models.fields.TextField: address1>,
+  <django.db.models.fields.TextField: address2>,
+  <django.db.models.fields.CharField: country>,
+  <django.db.models.fields.CharField: state>,
+  <django.db.models.fields.CharField: city>,
+  <django.db.models.fields.CharField: mobile_number>,
+  <django.db.models.fields.CharField: zipcode>,
+  <django.db.models.fields.DateTimeField: created_at>,
+  <django.db.models.fields.DateTimeField: updated_at>]
+                   
+                 
+                   
+                     pk_set
+                     False
+                   
+                 
+                   
+                     pk_val
+                     None
+                   
+                 
+                   
+                     raw
+                     False
+                   
+                 
+                   
+                     returning_fields
+                     [<django.db.models.fields.BigAutoField: id>]
+                   
+                 
+                   
+                     self
+                     <UserAccount: User1783287314600>
+                   
+                 
+                   
+                     update_fields
+                     None
+                   
+                 
+                   
+                     updated
+                     False
+                   
+                 
+                   
+                     using
+                     'default'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 908, in _do_insert
+           
+
+           
+             
+               
+                 
+                 
+                       def _do_insert(self, manager, using, fields, returning_fields, raw):
+                 
+                           """
+                 
+                           Do an INSERT. If returning_fields is defined then this method should
+                 
+                           return the newly created data for the model.
+                 
+                           """
+                 
+                           return manager._insert(
+                 
+                               [self], fields=fields, returning_fields=returning_fields,
+                 
+                 
+               
+               
+                             using=using, raw=raw, …
+               
+               
+                 
+                   
+                           )
+                   
+                   
+                   
+                       def _prepare_related_fields_for_save(self, operation_name):
+                   
+                           # Ensure that a model instance without a PK hasn't been assigned to
+                   
+                           # a ForeignKey or OneToOneField on this model. If the field is
+                   
+                           # nullable, allowing the save would result in silent data loss.
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     fields
+                     [<django.db.models.fields.CharField: name>,
+  <django.db.models.fields.EmailField: email>,
+  <django.db.models.fields.CharField: title>,
+  <django.db.models.fields.CharField: password>,
+  <django.db.models.fields.CharField: birth_day>,
+  <django.db.models.fields.CharField: birth_month>,
+  <django.db.models.fields.CharField: birth_year>,
+  <django.db.models.fields.CharField: first_name>,
+  <django.db.models.fields.CharField: last_name>,
+  <django.db.models.fields.CharField: company>,
+  <django.db.models.fields.TextField: address1>,
+  <django.db.models.fields.TextField: address2>,
+  <django.db.models.fields.CharField: country>,
+  <django.db.models.fields.CharField: state>,
+  <django.db.models.fields.CharField: city>,
+  <django.db.models.fields.CharField: mobile_number>,
+  <django.db.models.fields.CharField: zipcode>,
+  <django.db.models.fields.DateTimeField: created_at>,
+  <django.db.models.fields.DateTimeField: updated_at>]
+                   
+                 
+                   
+                     manager
+                     <django.db.models.manager.Manager object at 0x15127fb97650>
+                   
+                 
+                   
+                     raw
+                     False
+                   
+                 
+                   
+                     returning_fields
+                     [<django.db.models.fields.BigAutoField: id>]
+                   
+                 
+                   
+                     self
+                     <UserAccount: User1783287314600>
+                   
+                 
+                   
+                     using
+                     'default'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py, line 85, in manager_method
+           
+
+           
+             
+               
+                 
+                 
+                       def check(self, **kwargs):
+                 
+                           return []
+                 
+                   
+                 
+                       @classmethod
+                 
+                       def _get_queryset_methods(cls, queryset_class):
+                 
+                           def create_method(name, method):
+                 
+                               def manager_method(self, *args, **kwargs):
+                 
+                 
+               
+               
+                                 return getattr(self.get_queryset(), name)(*args, **kwargs) …
+               
+               
+                 
+                   
+                               manager_method.__name__ = method.__name__
+                   
+                               manager_method.__doc__ = method.__doc__
+                   
+                               return manager_method
+                   
+                   
+                   
+                           new_methods = {}
+                   
+                           for name, method in inspect.getmembers(queryset_class, predicate=inspect.isfunction):
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     args
+                     ([<UserAccount: User1783287314600>],)
+                   
+                 
+                   
+                     kwargs
+                     {'fields': [<django.db.models.fields.CharField: name>,
+             <django.db.models.fields.EmailField: email>,
+             <django.db.models.fields.CharField: title>,
+             <django.db.models.fields.CharField: password>,
+             <django.db.models.fields.CharField: birth_day>,
+             <django.db.models.fields.CharField: birth_month>,
+             <django.db.models.fields.CharField: birth_year>,
+             <django.db.models.fields.CharField: first_name>,
+             <django.db.models.fields.CharField: last_name>,
+             <django.db.models.fields.CharField: company>,
+             <django.db.models.fields.TextField: address1>,
+             <django.db.models.fields.TextField: address2>,
+             <django.db.models.fields.CharField: country>,
+             <django.db.models.fields.CharField: state>,
+             <django.db.models.fields.CharField: city>,
+             <django.db.models.fields.CharField: mobile_number>,
+             <django.db.models.fields.CharField: zipcode>,
+             <django.db.models.fields.DateTimeField: created_at>,
+             <django.db.models.fields.DateTimeField: updated_at>],
+  'raw': False,
+  'returning_fields': [<django.db.models.fields.BigAutoField: id>],
+  'using': 'default'}
+                   
+                 
+                   
+                     name
+                     '_insert'
+                   
+                 
+                   
+                     self
+                     <django.db.models.manager.Manager object at 0x15127fb97650>
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py, line 1270, in _insert
+           
+
+           
+             
+               
+                 
+                 
+                           the InsertQuery class and is how Model.save() is implemented.
+                 
+                           """
+                 
+                           self._for_write = True
+                 
+                           if using is None:
+                 
+                               using = self.db
+                 
+                           query = sql.InsertQuery(self.model, ignore_conflicts=ignore_conflicts)
+                 
+                           query.insert_values(fields, objs, raw=raw)
+                 
+                 
+               
+               
+                         return query.get_compiler(using=using).execute_sql(returning_fields) …
+               
+               
+                 
+                   
+                       _insert.alters_data = True
+                   
+                       _insert.queryset_only = False
+                   
+                   
+                   
+                       def _batched_insert(self, objs, fields, batch_size, ignore_conflicts=False):
+                   
+                           """
+                   
+                           Helper method for bulk_create() to insert objs one batch at a time.
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     fields
+                     [<django.db.models.fields.CharField: name>,
+  <django.db.models.fields.EmailField: email>,
+  <django.db.models.fields.CharField: title>,
+  <django.db.models.fields.CharField: password>,
+  <django.db.models.fields.CharField: birth_day>,
+  <django.db.models.fields.CharField: birth_month>,
+  <django.db.models.fields.CharField: birth_year>,
+  <django.db.models.fields.CharField: first_name>,
+  <django.db.models.fields.CharField: last_name>,
+  <django.db.models.fields.CharField: company>,
+  <django.db.models.fields.TextField: address1>,
+  <django.db.models.fields.TextField: address2>,
+  <django.db.models.fields.CharField: country>,
+  <django.db.models.fields.CharField: state>,
+  <django.db.models.fields.CharField: city>,
+  <django.db.models.fields.CharField: mobile_number>,
+  <django.db.models.fields.CharField: zipcode>,
+  <django.db.models.fields.DateTimeField: created_at>,
+  <django.db.models.fields.DateTimeField: updated_at>]
+                   
+                 
+                   
+                     ignore_conflicts
+                     False
+                   
+                 
+                   
+                     objs
+                     [<UserAccount: User1783287314600>]
+                   
+                 
+                   
+                     query
+                     <django.db.models.sql.subqueries.InsertQuery object at 0x15127fac4c50>
+                   
+                 
+                   
+                     raw
+                     False
+                   
+                 
+                   
+                     returning_fields
+                     [<django.db.models.fields.BigAutoField: id>]
+                   
+                 
+                   
+                     self
+                     <QuerySet [<UserAccount: hemalatha Sigamani>, <UserAccount: Hadia>, <UserAccount: Unathi Sobekwa>, <UserAccount: shadabkhan>, <UserAccount: shadab403>, <UserAccount: Shadab Ali khan>, <UserAccount: shadab431>, <UserAccount: shadab116>, <UserAccount: shadabkhan>, <UserAccount: shadab543>, <UserAccount: shadab77>, <UserAccount: shadab412>, <UserAccount: shadab396>, <UserAccount: shadab859>, <UserAccount: Shadab>, <UserAccount: qasim>, <UserAccount: safi>, <UserAccount: Ganesha>, <UserAccount: Tom Cruise>, <UserAccount: Ashvin Potut Roy>, '...(remaining elements truncated)...']>
+                   
+                 
+                   
+                     using
+                     'default'
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py, line 1416, in execute_sql
+           
+
+           
+             
+               
+                 
+                 
+                           assert not (
+                 
+                               returning_fields and len(self.query.objs) != 1 and
+                 
+                               not self.connection.features.can_return_rows_from_bulk_insert
+                 
+                           )
+                 
+                           self.returning_fields = returning_fields
+                 
+                           with self.connection.cursor() as cursor:
+                 
+                               for sql, params in self.as_sql():
+                 
+                 
+               
+               
+                                 cursor.execute(sql, params) …
+               
+               
+                 
+                   
+                               if not self.returning_fields:
+                   
+                                   return []
+                   
+                               if self.connection.features.can_return_rows_from_bulk_insert and len(self.query.objs) > 1:
+                   
+                                   return self.connection.ops.fetch_returned_insert_rows(cursor)
+                   
+                               if self.connection.features.can_return_columns_from_insert:
+                   
+                                   assert len(self.query.objs) == 1
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     cursor
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     returning_fields
+                     [<django.db.models.fields.BigAutoField: id>]
+                   
+                 
+                   
+                     self
+                     <django.db.models.sql.compiler.SQLInsertCompiler object at 0x15127fbdc250>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 98, in execute
+           
+
+           
+             
+               
+                 
+                 
+                   
+                 
+                   class CursorDebugWrapper(CursorWrapper):
+                 
+                   
+                 
+                       # XXX callproc isn't instrumented at this time.
+                 
+                   
+                 
+                       def execute(self, sql, params=None):
+                 
+                           with self.debug_sql(sql, params, use_last_executed_query=True):
+                 
+                 
+               
+               
+                             return super().execute(sql, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def executemany(self, sql, param_list):
+                   
+                           with self.debug_sql(sql, param_list, many=True):
+                   
+                               return super().executemany(sql, param_list)
+                   
+                   
+                   
+                       @contextmanager
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     __class__
+                     <class 'django.db.backends.utils.CursorDebugWrapper'>
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 66, in execute
+           
+
+           
+             
+               
+                 
+                 
+                               elif kparams is None:
+                 
+                                   return self.cursor.callproc(procname, params)
+                 
+                               else:
+                 
+                                   params = params or ()
+                 
+                                   return self.cursor.callproc(procname, params, kparams)
+                 
+                   
+                 
+                       def execute(self, sql, params=None):
+                 
+                 
+               
+               
+                         return self._execute_with_wrappers(sql, params, many=False, executor=self._execute) …
+               
+               
+                 
+                   
+                   
+                   
+                       def executemany(self, sql, param_list):
+                   
+                           return self._execute_with_wrappers(sql, param_list, many=True, executor=self._executemany)
+                   
+                   
+                   
+                       def _execute_with_wrappers(self, sql, params, many, executor):
+                   
+                           context = {'connection': self.db, 'cursor': self}
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 75, in _execute_with_wrappers
+           
+
+           
+             
+               
+                 
+                 
+                       def executemany(self, sql, param_list):
+                 
+                           return self._execute_with_wrappers(sql, param_list, many=True, executor=self._executemany)
+                 
+                   
+                 
+                       def _execute_with_wrappers(self, sql, params, many, executor):
+                 
+                           context = {'connection': self.db, 'cursor': self}
+                 
+                           for wrapper in reversed(self.db.execute_wrappers):
+                 
+                               executor = functools.partial(wrapper, executor)
+                 
+                 
+               
+               
+                         return executor(sql, params, many, context) …
+               
+               
+                 
+                   
+                   
+                   
+                       def _execute(self, sql, params, *ignored_wrapper_args):
+                   
+                           self.db.validate_no_broken_transaction()
+                   
+                           with self.db.wrap_database_errors:
+                   
+                               if params is None:
+                   
+                                   # params default might be backend specific.
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     context
+                     {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
+  'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>}
+                   
+                 
+                   
+                     executor
+                     <bound method CursorWrapper._execute of <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>>
+                   
+                 
+                   
+                     many
+                     False
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
+           
+
+           
+             
+               
+                 
+                 
+                       def _execute(self, sql, params, *ignored_wrapper_args):
+                 
+                           self.db.validate_no_broken_transaction()
+                 
+                           with self.db.wrap_database_errors:
+                 
+                               if params is None:
+                 
+                                   # params default might be backend specific.
+                 
+                                   return self.cursor.execute(sql)
+                 
+                               else:
+                 
+                 
+               
+               
+                                 return self.cursor.execute(sql, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def _executemany(self, sql, param_list, *ignored_wrapper_args):
+                   
+                           self.db.validate_no_broken_transaction()
+                   
+                           with self.db.wrap_database_errors:
+                   
+                               return self.cursor.executemany(sql, param_list)
+                   
+                   
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     ignored_wrapper_args
+                     (False,
+  {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
+   'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py, line 90, in __exit__
+           
+
+           
+             
+               
+                 
+                 
+                               db_exc_type = getattr(self.wrapper.Database, dj_exc_type.__name__)
+                 
+                               if issubclass(exc_type, db_exc_type):
+                 
+                                   dj_exc_value = dj_exc_type(*exc_value.args)
+                 
+                                   # Only set the 'errors_occurred' flag for errors that may make
+                 
+                                   # the connection unusable.
+                 
+                                   if dj_exc_type not in (DataError, IntegrityError):
+                 
+                                       self.wrapper.errors_occurred = True
+                 
+                 
+               
+               
+                                 raise dj_exc_value.with_traceback(traceback) from exc_value …
+               
+               
+                 
+                   
+                   
+                   
+                       def __call__(self, func):
+                   
+                           # Note that we are intentionally not using @wraps here for performance
+                   
+                           # reasons. Refs #21109.
+                   
+                           def inner(*args, **kwargs):
+                   
+                               with self:
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     db_exc_type
+                     <class 'sqlite3.IntegrityError'>
+                   
+                 
+                   
+                     dj_exc_type
+                     <class 'django.db.utils.IntegrityError'>
+                   
+                 
+                   
+                     dj_exc_value
+                     IntegrityError('UNIQUE constraint failed: website_useraccount.email')
+                   
+                 
+                   
+                     exc_type
+                     <class 'sqlite3.IntegrityError'>
+                   
+                 
+                   
+                     exc_value
+                     IntegrityError('UNIQUE constraint failed: website_useraccount.email')
+                   
+                 
+                   
+                     self
+                     <django.db.utils.DatabaseErrorWrapper object at 0x15127fcf2e50>
+                   
+                 
+                   
+                     traceback
+                     <traceback object at 0x15127fa73190>
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
+           
+
+           
+             
+               
+                 
+                 
+                       def _execute(self, sql, params, *ignored_wrapper_args):
+                 
+                           self.db.validate_no_broken_transaction()
+                 
+                           with self.db.wrap_database_errors:
+                 
+                               if params is None:
+                 
+                                   # params default might be backend specific.
+                 
+                                   return self.cursor.execute(sql)
+                 
+                               else:
+                 
+                 
+               
+               
+                                 return self.cursor.execute(sql, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def _executemany(self, sql, param_list, *ignored_wrapper_args):
+                   
+                           self.db.validate_no_broken_transaction()
+                   
+                           with self.db.wrap_database_errors:
+                   
+                               return self.cursor.executemany(sql, param_list)
+                   
+                   
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     ignored_wrapper_args
+                     (False,
+  {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
+   'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
+                   
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     self
+                     <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
+                   
+                 
+                   
+                     sql
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
+  '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
+                   
+                 
+               
+             
+           
+         
+       
+         
+         
+           
+             /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
+           
+
+           
+             
+               
+                 
+                 
+                       This fixes it -- but note that if you want to use a literal "%s" in a query,
+                 
+                       you'll need to use "%%s".
+                 
+                       """
+                 
+                       def execute(self, query, params=None):
+                 
+                           if params is None:
+                 
+                               return Database.Cursor.execute(self, query)
+                 
+                           query = self.convert_query(query)
+                 
+                 
+               
+               
+                         return Database.Cursor.execute(self, query, params) …
+               
+               
+                 
+                   
+                   
+                   
+                       def executemany(self, query, param_list):
+                   
+                           query = self.convert_query(query)
+                   
+                           return Database.Cursor.executemany(self, query, param_list)
+                   
+                   
+                   
+                       def convert_query(self, query):
+                   
+               
+               
+             
+           
+
+           
+             
+                 
+                     ▶ Local vars
+                 
+             
+             
+               
+                 
+                   Variable
+                   Value
+                 
+               
+               
+                 
+                   
+                     params
+                     ['User1783287314600',
+  'user_1783287314600@test.com',
+  '',
+  'Pass_1783287314600',
+  '',
+  '',
+  '',
+  'John',
+  'Doe',
+  '',
+  'Street 123',
+  '',
+  'United States',
+  'TestState',
+  'TestCity',
+  '0700000000',
+  '10000',
+  '2026-07-05 21:35:18.845389',
+  '2026-07-05 21:35:18.845449']
+                   
+                 
+                   
+                     query
+                     ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
+  '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
+  '"company", "address1", "address2", "country", "state", "city", '
+  '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (?, ?, ?, ?, '
+  '?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
+                   
+                 
+                   
+                     self
+                     <django.db.backends.sqlite3.base.SQLiteCursorWrapper object at 0x1512807db7d0>
+                   
+                 
+               
+             
+           
+         
+       
+     
+   
+   
+
+   
+     
+     
+     
+     
+     Environment:
+
+
+ Request Method: POST
+ Request URL: https://automationexercise.com/signup
+
+ Django Version: 3.2.8
+ Python Version: 3.7.17
+ Installed Applications:
+ ['django.contrib.admin',
+  'django.contrib.auth',
+  'django.contrib.contenttypes',
+  'django.contrib.sessions',
+  'django.contrib.messages',
+  'django.contrib.staticfiles',
+  'website',
+  'apis',
+  'rest_framework']
+ Installed Middleware:
+ ['django.middleware.security.SecurityMiddleware',
+  'django.contrib.sessions.middleware.SessionMiddleware',
+  'django.middleware.common.CommonMiddleware',
+  'django.middleware.csrf.CsrfViewMiddleware',
+  'django.contrib.auth.middleware.AuthenticationMiddleware',
+  'django.contrib.messages.middleware.MessageMiddleware',
+  'django.middleware.clickjacking.XFrameOptionsMiddleware']
+
+
+
+ Traceback (most recent call last):
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
+     return self.cursor.execute(sql, params)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py", line 423, in execute
+     return Database.Cursor.execute(self, query, params)
+
+ The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py", line 47, in inner
+     response = get_response(request)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py", line 181, in _get_response
+     response = wrapped_callback(request, *callback_args, **callback_kwargs)
+   File "/home/duhds4uw5648/automation_exercise/website/views.py", line 200, in signup
+     account.save()
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 727, in save
+     force_update=force_update, update_fields=update_fields)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 765, in save_base
+     force_update, using, update_fields,
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 868, in _save_table
+     results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 908, in _do_insert
+     using=using, raw=raw,
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py", line 85, in manager_method
+     return getattr(self.get_queryset(), name)(*args, **kwargs)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py", line 1270, in _insert
+     return query.get_compiler(using=using).execute_sql(returning_fields)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py", line 1416, in execute_sql
+     cursor.execute(sql, params)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 98, in execute
+     return super().execute(sql, params)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 66, in execute
+     return self._execute_with_wrappers(sql, params, many=False, executor=self._execute)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 75, in _execute_with_wrappers
+     return executor(sql, params, many, context)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
+     return self.cursor.execute(sql, params)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py", line 90, in __exit__
+     raise dj_exc_value.with_traceback(traceback) from exc_value
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
+     return self.cursor.execute(sql, params)
+   File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py", line 423, in execute
+     return Database.Cursor.execute(self, query, params)
+
+ Exception Type: IntegrityError at /signup
+ Exception Value: UNIQUE constraint failed: website_useraccount.email
+
+   
+   Share this traceback on a public website
+   
+
+
+
+
+
+
+   Request information
+
+
+   
+     USER
+     AnonymousUser
+   
+
+   GET
+   
+     No GET data
+   
+
+   POST
+   
+     
+       
+         
+           Variable
+           Value
+         
+       
+       
+         
+           
+             csrfmiddlewaretoken
+             '09nDbFzS1g23E85b6ocEa2pJ3LjiwYObYYZ19q0rIbtrU3z06edwn8WXUEMx2fPw'
+           
+         
+           
+             name
+             'User1783287314600'
+           
+         
+           
+             email_address
+             'user_1783287314600@test.com'
+           
+         
+           
+             password
+             'Pass_1783287314600'
+           
+         
+           
+             days
+             ''
+           
+         
+           
+             months
+             ''
+           
+         
+           
+             years
+             ''
+           
+         
+           
+             first_name
+             'John'
+           
+         
+           
+             last_name
+             'Doe'
+           
+         
+           
+             company
+             ''
+           
+         
+           
+             address1
+             'Street 123'
+           
+         
+           
+             address2
+             ''
+           
+         
+           
+             country
+             'United States'
+           
+         
+           
+             state
+             'TestState'
+           
+         
+           
+             city
+             'TestCity'
+           
+         
+           
+             zipcode
+             '10000'
+           
+         
+           
+             mobile_number
+             '0700000000'
+           
+         
+           
+             form_type
+             'create_account'
+           
+         
+       
+     
+   
+   FILES
+   
+     No FILES data
+   
+
+
+   COOKIES
+   
+     
+       
+         
+           Variable
+           Value
+         
+       
+       
+         
+           
+             csrftoken
+             '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'
+           
+         
+           
+             FCCDCF
+             '%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D'
+           
+         
+           
+             __gads
+             'ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A'
+           
+         
+           
+             __gpi
+             'UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA'
+           
+         
+           
+             __eoi
+             'ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek'
+           
+         
+           
+             FCNEC
+             '%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D'
+           
+         
+       
+     
+   
+
+   META
+   
+     
+       
+         Variable
+         Value
+       
+     
+     
+       
+         
+           CONTENT_LENGTH
+           '385'
+         
+       
+         
+           CONTENT_TYPE
+           'application/x-www-form-urlencoded'
+         
+       
+         
+           CSRF_COOKIE
+           '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'
+         
+       
+         
+           H2PUSH
+           'off'
+         
+       
+         
+           H2_PUSH
+           'off'
+         
+       
+         
+           H2_PUSHED
+           ''
+         
+       
+         
+           H2_PUSHED_ON
+           ''
+         
+       
+         
+           H2_STREAM_ID
+           '107'
+         
+       
+         
+           H2_STREAM_TAG
+           '1562250-3231-107'
+         
+       
+         
+           HTTP2
+           'on'
+         
+       
+         
+           HTTPS
+           'on'
+         
+       
+         
+           HTTP_ACCEPT
+           'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
+         
+       
+         
+           HTTP_ACCEPT_ENCODING
+           'gzip, br'
+         
+       
+         
+           HTTP_ACCEPT_LANGUAGE
+           'en-US'
+         
+       
+         
+           HTTP_CACHE_CONTROL
+           'max-age=0'
+         
+       
+         
+           HTTP_CDN_LOOP
+           'cloudflare; loops=1'
+         
+       
+         
+           HTTP_CF_CONNECTING_IP
+           '46.217.107.230'
+         
+       
+         
+           HTTP_CF_IPCOUNTRY
+           'MK'
+         
+       
+         
+           HTTP_CF_RAY
+           'a1697fae0c2b6f5c-ATH'
+         
+       
+         
+           HTTP_CF_VISITOR
+           '{"scheme":"https"}'
+         
+       
+         
+           HTTP_COOKIE
+           ('csrftoken=0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b; '
+  'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D; '
+  '__gads=ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A; '
+  '__gpi=UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA; '
+  '__eoi=ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek; '
+  'FCNEC=%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D')
+         
+       
+         
+           HTTP_HOST
+           'automationexercise.com'
+         
+       
+         
+           HTTP_ORIGIN
+           'https://automationexercise.com'
+         
+       
+         
+           HTTP_PRIORITY
+           'u=0, i'
+         
+       
+         
+           HTTP_REFERER
+           'https://automationexercise.com/signup'
+         
+       
+         
+           HTTP_SEC_CH_UA
+           '"HeadlessChrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"'
+         
+       
+         
+           HTTP_SEC_CH_UA_MOBILE
+           '?0'
+         
+       
+         
+           HTTP_SEC_CH_UA_PLATFORM
+           '"Windows"'
+         
+       
+         
+           HTTP_SEC_FETCH_DEST
+           'document'
+         
+       
+         
+           HTTP_SEC_FETCH_MODE
+           'navigate'
+         
+       
+         
+           HTTP_SEC_FETCH_SITE
+           'same-origin'
+         
+       
+         
+           HTTP_SEC_FETCH_USER
+           '?1'
+         
+       
+         
+           HTTP_UPGRADE_INSECURE_REQUESTS
+           '1'
+         
+       
+         
+           HTTP_USER_AGENT
+           ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like '
+  'Gecko) Chrome/149.0.7827.55 Safari/537.36')
+         
+       
+         
+           HTTP_X_FORWARDED_PROTO
+           'https'
+         
+       
+         
+           HTTP_X_HTTPS
+           '1'
+         
+       
+         
+           PASSENGER_CONNECT_PASSWORD
+           '********************'
+         
+       
+         
+           PATH_INFO
+           '/signup'
+         
+       
+         
+           QUERY_STRING
+           ''
+         
+       
+         
+           REMOTE_ADDR
+           '46.217.107.230'
+         
+       
+         
+           REMOTE_PORT
+           '11136'
+         
+       
+         
+           REQUEST_METHOD
+           'POST'
+         
+       
+         
+           REQUEST_URI
+           '/signup'
+         
+       
+         
+           SCRIPT_NAME
+           ''
+         
+       
+         
+           SCRIPT_URI
+           'https://automationexercise.com/signup'
+         
+       
+         
+           SCRIPT_URL
+           '/signup'
+         
+       
+         
+           SERVER_NAME
+           'automationexercise.com'
+         
+       
+         
+           SERVER_PORT
+           '443'
+         
+       
+         
+           SERVER_PROTOCOL
+           'HTTP/1.1'
+         
+       
+         
+           SERVER_SOFTWARE
+           ('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 '
+  'Phusion_Passenger/6.1.2')
+         
+       
+         
+           SSL_TLS_SNI
+           'automationexercise.com'
+         
+       
+         
+           UNIQUE_ID
+           'akrOFotkVoenN9TTA-byLgAAEh0'
+         
+       
+         
+           USER_ID
+           '8307509'
+         
+       
+         
+           passenger.hijack
+           '********************'
+         
+       
+         
+           wsgi.errors
+           <_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>
+         
+       
+         
+           wsgi.input
+           <_io.BufferedReader name=15>
+         
+       
+         
+           wsgi.multiprocess
+           True
+         
+       
+         
+           wsgi.multithread
+           False
+         
+       
+         
+           wsgi.run_once
+           False
+         
+       
+         
+           wsgi.url_scheme
+           'https'
+         
+       
+         
+           wsgi.version
+           (1, 0)
+         
+       
+     
+   
+
+
+   Settings
+   Using settings module automation_exercise.settings
+   
+     
+       
+         Setting
+         Value
+       
+     
+     
+       
+         
+           ABSOLUTE_URL_OVERRIDES
+           {}
+         
+       
+         
+           ADMINS
+           []
+         
+       
+         
+           ALLOWED_HOSTS
+           ['*']
+         
+       
+         
+           APPEND_SLASH
+           True
+         
+       
+         
+           AUTHENTICATION_BACKENDS
+           ['django.contrib.auth.backends.ModelBackend']
+         
+       
+         
+           AUTH_PASSWORD_VALIDATORS
+           '********************'
+         
+       
+         
+           AUTH_USER_MODEL
+           'auth.User'
+         
+       
+         
+           BASE_DIR
+           PosixPath('/home/duhds4uw5648/automation_exercise')
+         
+       
+         
+           CACHES
+           {'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}}
+         
+       
+         
+           CACHE_MIDDLEWARE_ALIAS
+           'default'
+         
+       
+         
+           CACHE_MIDDLEWARE_KEY_PREFIX
+           '********************'
+         
+       
+         
+           CACHE_MIDDLEWARE_SECONDS
+           600
+         
+       
+         
+           CSRF_COOKIE_AGE
+           31449600
+         
+       
+         
+           CSRF_COOKIE_DOMAIN
+           None
+         
+       
+         
+           CSRF_COOKIE_HTTPONLY
+           False
+         
+       
+         
+           CSRF_COOKIE_NAME
+           'csrftoken'
+         
+       
+         
+           CSRF_COOKIE_PATH
+           '/'
+         
+       
+         
+           CSRF_COOKIE_SAMESITE
+           'Lax'
+         
+       
+         
+           CSRF_COOKIE_SECURE
+           False
+         
+       
+         
+           CSRF_FAILURE_VIEW
+           'django.views.csrf.csrf_failure'
+         
+       
+         
+           CSRF_HEADER_NAME
+           'HTTP_X_CSRFTOKEN'
+         
+       
+         
+           CSRF_TRUSTED_ORIGINS
+           []
+         
+       
+         
+           CSRF_USE_SESSIONS
+           False
+         
+       
+         
+           DATABASES
+           {'default': {'ATOMIC_REQUESTS': False,
+              'AUTOCOMMIT': True,
+              'CONN_MAX_AGE': 0,
+              'ENGINE': 'django.db.backends.sqlite3',
+              'HOST': '',
+              'NAME': PosixPath('/home/duhds4uw5648/automation_exercise/db.sqlite3'),
+              'OPTIONS': {},
+              'PASSWORD': '********************',
+              'PORT': '',
+              'TEST': {'CHARSET': None,
+                       'COLLATION': None,
+                       'MIGRATE': True,
+                       'MIRROR': None,
+                       'NAME': None},
+              'TIME_ZONE': None,
+              'USER': ''}}
+         
+       
+         
+           DATABASE_ROUTERS
+           []
+         
+       
+         
+           DATA_UPLOAD_MAX_MEMORY_SIZE
+           2621440
+         
+       
+         
+           DATA_UPLOAD_MAX_NUMBER_FIELDS
+           1000
+         
+       
+         
+           DATETIME_FORMAT
+           'N j, Y, P'
+         
+       
+         
+           DATETIME_INPUT_FORMATS
+           ['%Y-%m-%d %H:%M:%S',
+  '%Y-%m-%d %H:%M:%S.%f',
+  '%Y-%m-%d %H:%M',
+  '%m/%d/%Y %H:%M:%S',
+  '%m/%d/%Y %H:%M:%S.%f',
+  '%m/%d/%Y %H:%M',
+  '%m/%d/%y %H:%M:%S',
+  '%m/%d/%y %H:%M:%S.%f',
+  '%m/%d/%y %H:%M']
+         
+       
+         
+           DATE_FORMAT
+           'N j, Y'
+         
+       
+         
+           DATE_INPUT_FORMATS
+           ['%Y-%m-%d',
+  '%m/%d/%Y',
+  '%m/%d/%y',
+  '%b %d %Y',
+  '%b %d, %Y',
+  '%d %b %Y',
+  '%d %b, %Y',
+  '%B %d %Y',
+  '%B %d, %Y',
+  '%d %B %Y',
+  '%d %B, %Y']
+         
+       
+         
+           DEBUG
+           True
+         
+       
+         
+           DEBUG_PROPAGATE_EXCEPTIONS
+           False
+         
+       
+         
+           DECIMAL_SEPARATOR
+           '.'
+         
+       
+         
+           DEFAULT_AUTO_FIELD
+           'django.db.models.BigAutoField'
+         
+       
+         
+           DEFAULT_CHARSET
+           'utf-8'
+         
+       
+         
+           DEFAULT_EXCEPTION_REPORTER
+           'django.views.debug.ExceptionReporter'
+         
+       
+         
+           DEFAULT_EXCEPTION_REPORTER_FILTER
+           'django.views.debug.SafeExceptionReporterFilter'
+         
+       
+         
+           DEFAULT_FILE_STORAGE
+           'django.core.files.storage.FileSystemStorage'
+         
+       
+         
+           DEFAULT_FROM_EMAIL
+           'webmaster@localhost'
+         
+       
+         
+           DEFAULT_HASHING_ALGORITHM
+           'sha256'
+         
+       
+         
+           DEFAULT_INDEX_TABLESPACE
+           ''
+         
+       
+         
+           DEFAULT_TABLESPACE
+           ''
+         
+       
+         
+           DISALLOWED_USER_AGENTS
+           []
+         
+       
+         
+           EMAIL_BACKEND
+           'django.core.mail.backends.smtp.EmailBackend'
+         
+       
+         
+           EMAIL_HOST
+           'localhost'
+         
+       
+         
+           EMAIL_HOST_PASSWORD
+           '********************'
+         
+       
+         
+           EMAIL_HOST_USER
+           ''
+         
+       
+         
+           EMAIL_PORT
+           25
+         
+       
+         
+           EMAIL_SSL_CERTFILE
+           None
+         
+       
+         
+           EMAIL_SSL_KEYFILE
+           '********************'
+         
+       
+         
+           EMAIL_SUBJECT_PREFIX
+           '[Django] '
+         
+       
+         
+           EMAIL_TIMEOUT
+           None
+         
+       
+         
+           EMAIL_USE_LOCALTIME
+           False
+         
+       
+         
+           EMAIL_USE_SSL
+           False
+         
+       
+         
+           EMAIL_USE_TLS
+           False
+         
+       
+         
+           FILE_UPLOAD_DIRECTORY_PERMISSIONS
+           None
+         
+       
+         
+           FILE_UPLOAD_HANDLERS
+           ['django.core.files.uploadhandler.MemoryFileUploadHandler',
+  'django.core.files.uploadhandler.TemporaryFileUploadHandler']
+         
+       
+         
+           FILE_UPLOAD_MAX_MEMORY_SIZE
+           2621440
+         
+       
+         
+           FILE_UPLOAD_PERMISSIONS
+           420
+         
+       
+         
+           FILE_UPLOAD_TEMP_DIR
+           None
+         
+       
+         
+           FIRST_DAY_OF_WEEK
+           0
+         
+       
+         
+           FIXTURE_DIRS
+           []
+         
+       
+         
+           FORCE_SCRIPT_NAME
+           None
+         
+       
+         
+           FORMAT_MODULE_PATH
+           None
+         
+       
+         
+           FORM_RENDERER
+           'django.forms.renderers.DjangoTemplates'
+         
+       
+         
+           IGNORABLE_404_URLS
+           []
+         
+       
+         
+           INSTALLED_APPS
+           ['django.contrib.admin',
+  'django.contrib.auth',
+  'django.contrib.contenttypes',
+  'django.contrib.sessions',
+  'django.contrib.messages',
+  'django.contrib.staticfiles',
+  'website',
+  'apis',
+  'rest_framework']
+         
+       
+         
+           INTERNAL_IPS
+           []
+         
+       
+         
+           LANGUAGES
+           [('af', 'Afrikaans'),
+  ('ar', 'Arabic'),
+  ('ar-dz', 'Algerian Arabic'),
+  ('ast', 'Asturian'),
+  ('az', 'Azerbaijani'),
+  ('bg', 'Bulgarian'),
+  ('be', 'Belarusian'),
+  ('bn', 'Bengali'),
+  ('br', 'Breton'),
+  ('bs', 'Bosnian'),
+  ('ca', 'Catalan'),
+  ('cs', 'Czech'),
+  ('cy', 'Welsh'),
+  ('da', 'Danish'),
+  ('de', 'German'),
+  ('dsb', 'Lower Sorbian'),
+  ('el', 'Greek'),
+  ('en', 'English'),
+  ('en-au', 'Australian English'),
+  ('en-gb', 'British English'),
+  ('eo', 'Esperanto'),
+  ('es', 'Spanish'),
+  ('es-ar', 'Argentinian Spanish'),
+  ('es-co', 'Colombian Spanish'),
+  ('es-mx', 'Mexican Spanish'),
+  ('es-ni', 'Nicaraguan Spanish'),
+  ('es-ve', 'Venezuelan Spanish'),
+  ('et', 'Estonian'),
+  ('eu', 'Basque'),
+  ('fa', 'Persian'),
+  ('fi', 'Finnish'),
+  ('fr', 'French'),
+  ('fy', 'Frisian'),
+  ('ga', 'Irish'),
+  ('gd', 'Scottish Gaelic'),
+  ('gl', 'Galician'),
+  ('he', 'Hebrew'),
+  ('hi', 'Hindi'),
+  ('hr', 'Croatian'),
+  ('hsb', 'Upper Sorbian'),
+  ('hu', 'Hungarian'),
+  ('hy', 'Armenian'),
+  ('ia', 'Interlingua'),
+  ('id', 'Indonesian'),
+  ('ig', 'Igbo'),
+  ('io', 'Ido'),
+  ('is', 'Icelandic'),
+  ('it', 'Italian'),
+  ('ja', 'Japanese'),
+  ('ka', 'Georgian'),
+  ('kab', 'Kabyle'),
+  ('kk', 'Kazakh'),
+  ('km', 'Khmer'),
+  ('kn', 'Kannada'),
+  ('ko', 'Korean'),
+  ('ky', 'Kyrgyz'),
+  ('lb', 'Luxembourgish'),
+  ('lt', 'Lithuanian'),
+  ('lv', 'Latvian'),
+  ('mk', 'Macedonian'),
+  ('ml', 'Malayalam'),
+  ('mn', 'Mongolian'),
+  ('mr', 'Marathi'),
+  ('my', 'Burmese'),
+  ('nb', 'Norwegian Bokmål'),
+  ('ne', 'Nepali'),
+  ('nl', 'Dutch'),
+  ('nn', 'Norwegian Nynorsk'),
+  ('os', 'Ossetic'),
+  ('pa', 'Punjabi'),
+  ('pl', 'Polish'),
+  ('pt', 'Portuguese'),
+  ('pt-br', 'Brazilian Portuguese'),
+  ('ro', 'Romanian'),
+  ('ru', 'Russian'),
+  ('sk', 'Slovak'),
+  ('sl', 'Slovenian'),
+  ('sq', 'Albanian'),
+  ('sr', 'Serbian'),
+  ('sr-latn', 'Serbian Latin'),
+  ('sv', 'Swedish'),
+  ('sw', 'Swahili'),
+  ('ta', 'Tamil'),
+  ('te', 'Telugu'),
+  ('tg', 'Tajik'),
+  ('th', 'Thai'),
+  ('tk', 'Turkmen'),
+  ('tr', 'Turkish'),
+  ('tt', 'Tatar'),
+  ('udm', 'Udmurt'),
+  ('uk', 'Ukrainian'),
+  ('ur', 'Urdu'),
+  ('uz', 'Uzbek'),
+  ('vi', 'Vietnamese'),
+  ('zh-hans', 'Simplified Chinese'),
+  ('zh-hant', 'Traditional Chinese')]
+         
+       
+         
+           LANGUAGES_BIDI
+           ['he', 'ar', 'ar-dz', 'fa', 'ur']
+         
+       
+         
+           LANGUAGE_CODE
+           'en-us'
+         
+       
+         
+           LANGUAGE_COOKIE_AGE
+           None
+         
+       
+         
+           LANGUAGE_COOKIE_DOMAIN
+           None
+         
+       
+         
+           LANGUAGE_COOKIE_HTTPONLY
+           False
+         
+       
+         
+           LANGUAGE_COOKIE_NAME
+           'django_language'
+         
+       
+         
+           LANGUAGE_COOKIE_PATH
+           '/'
+         
+       
+         
+           LANGUAGE_COOKIE_SAMESITE
+           None
+         
+       
+         
+           LANGUAGE_COOKIE_SECURE
+           False
+         
+       
+         
+           LOCALE_PATHS
+           []
+         
+       
+         
+           LOGGING
+           {}
+         
+       
+         
+           LOGGING_CONFIG
+           'logging.config.dictConfig'
+         
+       
+         
+           LOGIN_REDIRECT_URL
+           '/accounts/profile/'
+         
+       
+         
+           LOGIN_URL
+           '/accounts/login/'
+         
+       
+         
+           LOGOUT_REDIRECT_URL
+           None
+         
+       
+         
+           MANAGERS
+           []
+         
+       
+         
+           MEDIA_ROOT
+           ''
+         
+       
+         
+           MEDIA_URL
+           '/'
+         
+       
+         
+           MESSAGE_STORAGE
+           'django.contrib.messages.storage.fallback.FallbackStorage'
+         
+       
+         
+           MIDDLEWARE
+           ['django.middleware.security.SecurityMiddleware',
+  'django.contrib.sessions.middleware.SessionMiddleware',
+  'django.middleware.common.CommonMiddleware',
+  'django.middleware.csrf.CsrfViewMiddleware',
+  'django.contrib.auth.middleware.AuthenticationMiddleware',
+  'django.contrib.messages.middleware.MessageMiddleware',
+  'django.middleware.clickjacking.XFrameOptionsMiddleware']
+         
+       
+         
+           MIGRATION_MODULES
+           {}
+         
+       
+         
+           MONTH_DAY_FORMAT
+           'F j'
+         
+       
+         
+           NUMBER_GROUPING
+           0
+         
+       
+         
+           PASSWORD_HASHERS
+           '********************'
+         
+       
+         
+           PASSWORD_RESET_TIMEOUT
+           '********************'
+         
+       
+         
+           PASSWORD_RESET_TIMEOUT_DAYS
+           '********************'
+         
+       
+         
+           PREPEND_WWW
+           False
+         
+       
+         
+           ROOT_URLCONF
+           'automation_exercise.urls'
+         
+       
+         
+           SECRET_KEY
+           '********************'
+         
+       
+         
+           SECURE_BROWSER_XSS_FILTER
+           False
+         
+       
+         
+           SECURE_CONTENT_TYPE_NOSNIFF
+           True
+         
+       
+         
+           SECURE_HSTS_INCLUDE_SUBDOMAINS
+           False
+         
+       
+         
+           SECURE_HSTS_PRELOAD
+           False
+         
+       
+         
+           SECURE_HSTS_SECONDS
+           0
+         
+       
+         
+           SECURE_PROXY_SSL_HEADER
+           None
+         
+       
+         
+           SECURE_REDIRECT_EXEMPT
+           []
+         
+       
+         
+           SECURE_REFERRER_POLICY
+           'same-origin'
+         
+       
+         
+           SECURE_SSL_HOST
+           None
+         
+       
+         
+           SECURE_SSL_REDIRECT
+           False
+         
+       
+         
+           SERVER_EMAIL
+           'root@localhost'
+         
+       
+         
+           SESSION_CACHE_ALIAS
+           'default'
+         
+       
+         
+           SESSION_COOKIE_AGE
+           1209600
+         
+       
+         
+           SESSION_COOKIE_DOMAIN
+           None
+         
+       
+         
+           SESSION_COOKIE_HTTPONLY
+           True
+         
+       
+         
+           SESSION_COOKIE_NAME
+           'sessionid'
+         
+       
+         
+           SESSION_COOKIE_PATH
+           '/'
+         
+       
+         
+           SESSION_COOKIE_SAMESITE
+           'Lax'
+         
+       
+         
+           SESSION_COOKIE_SECURE
+           False
+         
+       
+         
+           SESSION_ENGINE
+           'django.contrib.sessions.backends.db'
+         
+       
+         
+           SESSION_EXPIRE_AT_BROWSER_CLOSE
+           False
+         
+       
+         
+           SESSION_FILE_PATH
+           None
+         
+       
+         
+           SESSION_SAVE_EVERY_REQUEST
+           False
+         
+       
+         
+           SESSION_SERIALIZER
+           'django.contrib.sessions.serializers.JSONSerializer'
+         
+       
+         
+           SETTINGS_MODULE
+           'automation_exercise.settings'
+         
+       
+         
+           SHORT_DATETIME_FORMAT
+           'm/d/Y P'
+         
+       
+         
+           SHORT_DATE_FORMAT
+           'm/d/Y'
+         
+       
+         
+           SIGNING_BACKEND
+           'django.core.signing.TimestampSigner'
+         
+       
+         
+           SILENCED_SYSTEM_CHECKS
+           []
+         
+       
+         
+           STATICFILES_DIRS
+           []
+         
+       
+         
+           STATICFILES_FINDERS
+           ['django.contrib.staticfiles.finders.FileSystemFinder',
+  'django.contrib.staticfiles.finders.AppDirectoriesFinder']
+         
+       
+         
+           STATICFILES_STORAGE
+           'django.contrib.staticfiles.storage.StaticFilesStorage'
+         
+       
+         
+           STATIC_ROOT
+           '/home/duhds4uw5648/automation_exercise/static'
+         
+       
+         
+           STATIC_URL
+           '/static/'
+         
+       
+         
+           TEMPLATES
+           [{'APP_DIRS': True,
+   'BACKEND': 'django.template.backends.django.DjangoTemplates',
+   'DIRS': [],
+   'OPTIONS': {'context_processors': ['django.template.context_processors.debug',
+                                      'django.template.context_processors.request',
+                                      'django.contrib.auth.context_processors.auth',
+                                      'django.contrib.messages.context_processors.messages']}}]
+         
+       
+         
+           TEST_NON_SERIALIZED_APPS
+           []
+         
+       
+         
+           TEST_RUNNER
+           'django.test.runner.DiscoverRunner'
+         
+       
+         
+           THOUSAND_SEPARATOR
+           ','
+         
+       
+         
+           TIME_FORMAT
+           'P'
+         
+       
+         
+           TIME_INPUT_FORMATS
+           ['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']
+         
+       
+         
+           TIME_ZONE
+           'Asia/Kolkata'
+         
+       
+         
+           USE_I18N
+           True
+         
+       
+         
+           USE_L10N
+           True
+         
+       
+         
+           USE_THOUSAND_SEPARATOR
+           False
+         
+       
+         
+           USE_TZ
+           True
+         
+       
+         
+           USE_X_FORWARDED_HOST
+           False
+         
+       
+         
+           USE_X_FORWARDED_PORT
+           False
+         
+       
+         
+           WSGI_APPLICATION
+           'automation_exercise.wsgi.application'
+         
+       
+         
+           X_FRAME_OPTIONS
+           'DENY'
+         
+       
+         
+           YEAR_MONTH_FORMAT
+           'F Y'
+         
+       
+     
+   
+
+
+
+   
+     
+       You’re seeing this error because you have DEBUG = True in your
+       Django settings file. Change that to False, and Django will
+       display a standard page generated by the handler for this status code.
+     
+   
+
+
+
+
+

Call log:
  - Expect "toContainText" with timeout 20000ms
  - waiting for locator('body')
    40 × locator resolved to <body>…</body>
       - unexpected value "

  IntegrityError
       at /signup
  UNIQUE constraint failed: website_useraccount.email
  

    
      Request Method:
      POST
    
    
      Request URL:
      https://automationexercise.com/signup
    

    
      Django Version:
      3.2.8
    

    
      Exception Type:
      IntegrityError
    


    
      Exception Value:
      UNIQUE constraint failed: website_useraccount.email
    


    
      Exception Location:
      /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
    

    
      Python Executable:
      /home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin
    
    
      Python Version:
      3.7.17
    
    
      Python Path:
      ['/home/duhds4uw5648/automation_exercise',
 '/opt/alt/ruby27/share/passenger/helper-scripts',
 '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip',
 '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7',
 '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload',
 '/opt/alt/python37/lib64/python3.7',
 '/opt/alt/python37/lib/python3.7',
 '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages',
 '/home/duhds4uw5648/automation_exercise']
    
    
      Server time:
      Mon, 06 Jul 2026 03:05:19 +0530
    
  






  Traceback 
    Switch to copy-and-paste view
  
  
    
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
          

          
            
              
                
                
                      def _execute(self, sql, params, *ignored_wrapper_args):
                
                          self.db.validate_no_broken_transaction()
                
                          with self.db.wrap_database_errors:
                
                              if params is None:
                
                                  # params default might be backend specific.
                
                                  return self.cursor.execute(sql)
                
                              else:
                
                
              
              
                                return self.cursor.execute(sql, params) …
              
              
                
                  
                  
                  
                      def _executemany(self, sql, param_list, *ignored_wrapper_args):
                  
                          self.db.validate_no_broken_transaction()
                  
                          with self.db.wrap_database_errors:
                  
                              return self.cursor.executemany(sql, param_list)
                  
                  
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    ignored_wrapper_args
                    (False,
 {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
  'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
          

          
            
              
                
                
                      This fixes it -- but note that if you want to use a literal "%s" in a query,
                
                      you'll need to use "%%s".
                
                      """
                
                      def execute(self, query, params=None):
                
                          if params is None:
                
                              return Database.Cursor.execute(self, query)
                
                          query = self.convert_query(query)
                
                
              
              
                        return Database.Cursor.execute(self, query, params) …
              
              
                
                  
                  
                  
                      def executemany(self, query, param_list):
                  
                          query = self.convert_query(query)
                  
                          return Database.Cursor.executemany(self, query, param_list)
                  
                  
                  
                      def convert_query(self, query):
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    query
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (?, ?, ?, ?, '
 '?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                  
                
                  
                    self
                    <django.db.backends.sqlite3.base.SQLiteCursorWrapper object at 0x1512807db7d0>
                  
                
              
            
          
        
      
        
          
          
            The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:
          
        
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py, line 47, in inner
          

          
            
              
                
                
                                  response = await sync_to_async(response_for_exception, thread_sensitive=False)(request, exc)
                
                              return response
                
                          return inner
                
                      else:
                
                          @wraps(get_response)
                
                          def inner(request):
                
                              try:
                
                
              
              
                                response = get_response(request) …
              
              
                
                  
                              except Exception as exc:
                  
                                  response = response_for_exception(request, exc)
                  
                              return response
                  
                          return inner
                  
                  
                  
                  
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    exc
                    IntegrityError('UNIQUE constraint failed: website_useraccount.email')
                  
                
                  
                    get_response
                    <bound method BaseHandler._get_response of <django.core.handlers.wsgi.WSGIHandler object at 0x1512807c2c90>>
                  
                
                  
                    request
                    <WSGIRequest: POST '/signup'>
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py, line 181, in _get_response
          

          
            
              
                
                
                  
                
                          if response is None:
                
                              wrapped_callback = self.make_view_atomic(callback)
                
                              # If it is an asynchronous view, run it in a subthread.
                
                              if asyncio.iscoroutinefunction(wrapped_callback):
                
                                  wrapped_callback = async_to_sync(wrapped_callback)
                
                              try:
                
                
              
              
                                response = wrapped_callback(request, *callback_args, **callback_kwargs) …
              
              
                
                  
                              except Exception as e:
                  
                                  response = self.process_exception_by_middleware(e, request)
                  
                                  if response is None:
                  
                                      raise
                  
                  
                  
                          # Complain if the view returned None (a common error).
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    callback
                    <function signup at 0x151280798200>
                  
                
                  
                    callback_args
                    ()
                  
                
                  
                    callback_kwargs
                    {}
                  
                
                  
                    middleware_method
                    <bound method CsrfViewMiddleware.process_view of <django.middleware.csrf.CsrfViewMiddleware object at 0x1512807c9ad0>>
                  
                
                  
                    request
                    <WSGIRequest: POST '/signup'>
                  
                
                  
                    response
                    None
                  
                
                  
                    self
                    <django.core.handlers.wsgi.WSGIHandler object at 0x1512807c2c90>
                  
                
                  
                    wrapped_callback
                    <function signup at 0x151280798200>
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/automation_exercise/website/views.py, line 200, in signup
          

          
            
              
                
                
                              state = request.POST['state']
                
                              city = request.POST['city']
                
                              mobile_number = request.POST['mobile_number']
                
                              account = UserAccount(name=name, email=email, title=title, password=password, birth_day=days,
                
                                                    birth_month=months, birth_year=years, first_name=first_name, last_name=last_name,
                
                                                    company=company, address1=address1, address2=address2, country=country, state=state,
                
                                                    city=city, mobile_number=mobile_number, zipcode=zipcode)
                
                
              
              
                            account.save() …
              
              
                
                  
                              request.session['user_id'] = account.id
                  
                  
                  
                              record = EmailRecord.objects.filter(name=name, email=email, mobile_number=mobile_number)
                  
                              if not record:
                  
                                  new_record = EmailRecord(name=name, email=email, mobile_number=mobile_number)
                  
                                  new_record.save()
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    account
                    <UserAccount: User1783287314600>
                  
                
                  
                    address1
                    'Street 123'
                  
                
                  
                    address2
                    ''
                  
                
                  
                    city
                    'TestCity'
                  
                
                  
                    company
                    ''
                  
                
                  
                    country
                    'United States'
                  
                
                  
                    days
                    ''
                  
                
                  
                    email
                    'user_1783287314600@test.com'
                  
                
                  
                    first_name
                    'John'
                  
                
                  
                    form_type
                    'create_account'
                  
                
                  
                    last_name
                    'Doe'
                  
                
                  
                    mobile_number
                    '0700000000'
                  
                
                  
                    months
                    ''
                  
                
                  
                    name
                    'User1783287314600'
                  
                
                  
                    password
                    'Pass_1783287314600'
                  
                
                  
                    request
                    <WSGIRequest: POST '/signup'>
                  
                
                  
                    state
                    'TestState'
                  
                
                  
                    title
                    ''
                  
                
                  
                    years
                    ''
                  
                
                  
                    zipcode
                    '10000'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 727, in save
          

          
            
              
                
                
                                  if not field.primary_key and not hasattr(field, 'through'):
                
                                      field_names.add(field.attname)
                
                              loaded_fields = field_names.difference(deferred_fields)
                
                              if loaded_fields:
                
                                  update_fields = frozenset(loaded_fields)
                
                  
                
                          self.save_base(using=using, force_insert=force_insert,
                
                
              
              
                                       force_update=force_update, update_fields=update_fields) …
              
              
                
                  
                      save.alters_data = True
                  
                  
                  
                      def save_base(self, raw=False, force_insert=False,
                  
                                    force_update=False, using=None, update_fields=None):
                  
                          """
                  
                          Handle the parts of saving which should be done only once per save,
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    deferred_fields
                    set()
                  
                
                  
                    force_insert
                    False
                  
                
                  
                    force_update
                    False
                  
                
                  
                    self
                    <UserAccount: User1783287314600>
                  
                
                  
                    update_fields
                    None
                  
                
                  
                    using
                    'default'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 765, in save_base
          

          
            
              
                
                
                              context_manager = transaction.mark_for_rollback_on_error(using=using)
                
                          with context_manager:
                
                              parent_inserted = False
                
                              if not raw:
                
                                  parent_inserted = self._save_parents(cls, using, update_fields)
                
                              updated = self._save_table(
                
                                  raw, cls, force_insert or parent_inserted,
                
                
              
              
                                force_update, using, update_fields, …
              
              
                
                  
                              )
                  
                          # Store the database on which the object was saved
                  
                          self._state.db = using
                  
                          # Once saved, this is no longer a to-be-added instance.
                  
                          self._state.adding = False
                  
                  
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    cls
                    <class 'website.models.UserAccount'>
                  
                
                  
                    context_manager
                    <contextlib._GeneratorContextManager object at 0x15127fb6e9d0>
                  
                
                  
                    force_insert
                    False
                  
                
                  
                    force_update
                    False
                  
                
                  
                    meta
                    <Options for UserAccount>
                  
                
                  
                    origin
                    <class 'website.models.UserAccount'>
                  
                
                  
                    parent_inserted
                    False
                  
                
                  
                    raw
                    False
                  
                
                  
                    self
                    <UserAccount: User1783287314600>
                  
                
                  
                    update_fields
                    None
                  
                
                  
                    using
                    'default'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 868, in _save_table
          

          
            
              
                
                
                                      ),
                
                                  )['_order__max']
                
                              fields = meta.local_concrete_fields
                
                              if not pk_set:
                
                                  fields = [f for f in fields if f is not meta.auto_field]
                
                  
                
                              returning_fields = meta.db_returning_fields
                
                
              
              
                            results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw) …
              
              
                
                  
                              if results:
                  
                                  for value, field in zip(results[0], returning_fields):
                  
                                      setattr(self, field.attname, value)
                  
                          return updated
                  
                  
                  
                      def _do_update(self, base_qs, using, pk_val, values, update_fields, forced_update):
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    cls
                    <class 'website.models.UserAccount'>
                  
                
                  
                    fields
                    [<django.db.models.fields.CharField: name>,
 <django.db.models.fields.EmailField: email>,
 <django.db.models.fields.CharField: title>,
 <django.db.models.fields.CharField: password>,
 <django.db.models.fields.CharField: birth_day>,
 <django.db.models.fields.CharField: birth_month>,
 <django.db.models.fields.CharField: birth_year>,
 <django.db.models.fields.CharField: first_name>,
 <django.db.models.fields.CharField: last_name>,
 <django.db.models.fields.CharField: company>,
 <django.db.models.fields.TextField: address1>,
 <django.db.models.fields.TextField: address2>,
 <django.db.models.fields.CharField: country>,
 <django.db.models.fields.CharField: state>,
 <django.db.models.fields.CharField: city>,
 <django.db.models.fields.CharField: mobile_number>,
 <django.db.models.fields.CharField: zipcode>,
 <django.db.models.fields.DateTimeField: created_at>,
 <django.db.models.fields.DateTimeField: updated_at>]
                  
                
                  
                    force_insert
                    False
                  
                
                  
                    force_update
                    False
                  
                
                  
                    meta
                    <Options for UserAccount>
                  
                
                  
                    non_pks
                    [<django.db.models.fields.CharField: name>,
 <django.db.models.fields.EmailField: email>,
 <django.db.models.fields.CharField: title>,
 <django.db.models.fields.CharField: password>,
 <django.db.models.fields.CharField: birth_day>,
 <django.db.models.fields.CharField: birth_month>,
 <django.db.models.fields.CharField: birth_year>,
 <django.db.models.fields.CharField: first_name>,
 <django.db.models.fields.CharField: last_name>,
 <django.db.models.fields.CharField: company>,
 <django.db.models.fields.TextField: address1>,
 <django.db.models.fields.TextField: address2>,
 <django.db.models.fields.CharField: country>,
 <django.db.models.fields.CharField: state>,
 <django.db.models.fields.CharField: city>,
 <django.db.models.fields.CharField: mobile_number>,
 <django.db.models.fields.CharField: zipcode>,
 <django.db.models.fields.DateTimeField: created_at>,
 <django.db.models.fields.DateTimeField: updated_at>]
                  
                
                  
                    pk_set
                    False
                  
                
                  
                    pk_val
                    None
                  
                
                  
                    raw
                    False
                  
                
                  
                    returning_fields
                    [<django.db.models.fields.BigAutoField: id>]
                  
                
                  
                    self
                    <UserAccount: User1783287314600>
                  
                
                  
                    update_fields
                    None
                  
                
                  
                    updated
                    False
                  
                
                  
                    using
                    'default'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py, line 908, in _do_insert
          

          
            
              
                
                
                      def _do_insert(self, manager, using, fields, returning_fields, raw):
                
                          """
                
                          Do an INSERT. If returning_fields is defined then this method should
                
                          return the newly created data for the model.
                
                          """
                
                          return manager._insert(
                
                              [self], fields=fields, returning_fields=returning_fields,
                
                
              
              
                            using=using, raw=raw, …
              
              
                
                  
                          )
                  
                  
                  
                      def _prepare_related_fields_for_save(self, operation_name):
                  
                          # Ensure that a model instance without a PK hasn't been assigned to
                  
                          # a ForeignKey or OneToOneField on this model. If the field is
                  
                          # nullable, allowing the save would result in silent data loss.
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    fields
                    [<django.db.models.fields.CharField: name>,
 <django.db.models.fields.EmailField: email>,
 <django.db.models.fields.CharField: title>,
 <django.db.models.fields.CharField: password>,
 <django.db.models.fields.CharField: birth_day>,
 <django.db.models.fields.CharField: birth_month>,
 <django.db.models.fields.CharField: birth_year>,
 <django.db.models.fields.CharField: first_name>,
 <django.db.models.fields.CharField: last_name>,
 <django.db.models.fields.CharField: company>,
 <django.db.models.fields.TextField: address1>,
 <django.db.models.fields.TextField: address2>,
 <django.db.models.fields.CharField: country>,
 <django.db.models.fields.CharField: state>,
 <django.db.models.fields.CharField: city>,
 <django.db.models.fields.CharField: mobile_number>,
 <django.db.models.fields.CharField: zipcode>,
 <django.db.models.fields.DateTimeField: created_at>,
 <django.db.models.fields.DateTimeField: updated_at>]
                  
                
                  
                    manager
                    <django.db.models.manager.Manager object at 0x15127fb97650>
                  
                
                  
                    raw
                    False
                  
                
                  
                    returning_fields
                    [<django.db.models.fields.BigAutoField: id>]
                  
                
                  
                    self
                    <UserAccount: User1783287314600>
                  
                
                  
                    using
                    'default'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py, line 85, in manager_method
          

          
            
              
                
                
                      def check(self, **kwargs):
                
                          return []
                
                  
                
                      @classmethod
                
                      def _get_queryset_methods(cls, queryset_class):
                
                          def create_method(name, method):
                
                              def manager_method(self, *args, **kwargs):
                
                
              
              
                                return getattr(self.get_queryset(), name)(*args, **kwargs) …
              
              
                
                  
                              manager_method.__name__ = method.__name__
                  
                              manager_method.__doc__ = method.__doc__
                  
                              return manager_method
                  
                  
                  
                          new_methods = {}
                  
                          for name, method in inspect.getmembers(queryset_class, predicate=inspect.isfunction):
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    args
                    ([<UserAccount: User1783287314600>],)
                  
                
                  
                    kwargs
                    {'fields': [<django.db.models.fields.CharField: name>,
            <django.db.models.fields.EmailField: email>,
            <django.db.models.fields.CharField: title>,
            <django.db.models.fields.CharField: password>,
            <django.db.models.fields.CharField: birth_day>,
            <django.db.models.fields.CharField: birth_month>,
            <django.db.models.fields.CharField: birth_year>,
            <django.db.models.fields.CharField: first_name>,
            <django.db.models.fields.CharField: last_name>,
            <django.db.models.fields.CharField: company>,
            <django.db.models.fields.TextField: address1>,
            <django.db.models.fields.TextField: address2>,
            <django.db.models.fields.CharField: country>,
            <django.db.models.fields.CharField: state>,
            <django.db.models.fields.CharField: city>,
            <django.db.models.fields.CharField: mobile_number>,
            <django.db.models.fields.CharField: zipcode>,
            <django.db.models.fields.DateTimeField: created_at>,
            <django.db.models.fields.DateTimeField: updated_at>],
 'raw': False,
 'returning_fields': [<django.db.models.fields.BigAutoField: id>],
 'using': 'default'}
                  
                
                  
                    name
                    '_insert'
                  
                
                  
                    self
                    <django.db.models.manager.Manager object at 0x15127fb97650>
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py, line 1270, in _insert
          

          
            
              
                
                
                          the InsertQuery class and is how Model.save() is implemented.
                
                          """
                
                          self._for_write = True
                
                          if using is None:
                
                              using = self.db
                
                          query = sql.InsertQuery(self.model, ignore_conflicts=ignore_conflicts)
                
                          query.insert_values(fields, objs, raw=raw)
                
                
              
              
                        return query.get_compiler(using=using).execute_sql(returning_fields) …
              
              
                
                  
                      _insert.alters_data = True
                  
                      _insert.queryset_only = False
                  
                  
                  
                      def _batched_insert(self, objs, fields, batch_size, ignore_conflicts=False):
                  
                          """
                  
                          Helper method for bulk_create() to insert objs one batch at a time.
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    fields
                    [<django.db.models.fields.CharField: name>,
 <django.db.models.fields.EmailField: email>,
 <django.db.models.fields.CharField: title>,
 <django.db.models.fields.CharField: password>,
 <django.db.models.fields.CharField: birth_day>,
 <django.db.models.fields.CharField: birth_month>,
 <django.db.models.fields.CharField: birth_year>,
 <django.db.models.fields.CharField: first_name>,
 <django.db.models.fields.CharField: last_name>,
 <django.db.models.fields.CharField: company>,
 <django.db.models.fields.TextField: address1>,
 <django.db.models.fields.TextField: address2>,
 <django.db.models.fields.CharField: country>,
 <django.db.models.fields.CharField: state>,
 <django.db.models.fields.CharField: city>,
 <django.db.models.fields.CharField: mobile_number>,
 <django.db.models.fields.CharField: zipcode>,
 <django.db.models.fields.DateTimeField: created_at>,
 <django.db.models.fields.DateTimeField: updated_at>]
                  
                
                  
                    ignore_conflicts
                    False
                  
                
                  
                    objs
                    [<UserAccount: User1783287314600>]
                  
                
                  
                    query
                    <django.db.models.sql.subqueries.InsertQuery object at 0x15127fac4c50>
                  
                
                  
                    raw
                    False
                  
                
                  
                    returning_fields
                    [<django.db.models.fields.BigAutoField: id>]
                  
                
                  
                    self
                    <QuerySet [<UserAccount: hemalatha Sigamani>, <UserAccount: Hadia>, <UserAccount: Unathi Sobekwa>, <UserAccount: shadabkhan>, <UserAccount: shadab403>, <UserAccount: Shadab Ali khan>, <UserAccount: shadab431>, <UserAccount: shadab116>, <UserAccount: shadabkhan>, <UserAccount: shadab543>, <UserAccount: shadab77>, <UserAccount: shadab412>, <UserAccount: shadab396>, <UserAccount: shadab859>, <UserAccount: Shadab>, <UserAccount: qasim>, <UserAccount: safi>, <UserAccount: Ganesha>, <UserAccount: Tom Cruise>, <UserAccount: Ashvin Potut Roy>, '...(remaining elements truncated)...']>
                  
                
                  
                    using
                    'default'
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py, line 1416, in execute_sql
          

          
            
              
                
                
                          assert not (
                
                              returning_fields and len(self.query.objs) != 1 and
                
                              not self.connection.features.can_return_rows_from_bulk_insert
                
                          )
                
                          self.returning_fields = returning_fields
                
                          with self.connection.cursor() as cursor:
                
                              for sql, params in self.as_sql():
                
                
              
              
                                cursor.execute(sql, params) …
              
              
                
                  
                              if not self.returning_fields:
                  
                                  return []
                  
                              if self.connection.features.can_return_rows_from_bulk_insert and len(self.query.objs) > 1:
                  
                                  return self.connection.ops.fetch_returned_insert_rows(cursor)
                  
                              if self.connection.features.can_return_columns_from_insert:
                  
                                  assert len(self.query.objs) == 1
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    cursor
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    returning_fields
                    [<django.db.models.fields.BigAutoField: id>]
                  
                
                  
                    self
                    <django.db.models.sql.compiler.SQLInsertCompiler object at 0x15127fbdc250>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 98, in execute
          

          
            
              
                
                
                  
                
                  class CursorDebugWrapper(CursorWrapper):
                
                  
                
                      # XXX callproc isn't instrumented at this time.
                
                  
                
                      def execute(self, sql, params=None):
                
                          with self.debug_sql(sql, params, use_last_executed_query=True):
                
                
              
              
                            return super().execute(sql, params) …
              
              
                
                  
                  
                  
                      def executemany(self, sql, param_list):
                  
                          with self.debug_sql(sql, param_list, many=True):
                  
                              return super().executemany(sql, param_list)
                  
                  
                  
                      @contextmanager
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    __class__
                    <class 'django.db.backends.utils.CursorDebugWrapper'>
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 66, in execute
          

          
            
              
                
                
                              elif kparams is None:
                
                                  return self.cursor.callproc(procname, params)
                
                              else:
                
                                  params = params or ()
                
                                  return self.cursor.callproc(procname, params, kparams)
                
                  
                
                      def execute(self, sql, params=None):
                
                
              
              
                        return self._execute_with_wrappers(sql, params, many=False, executor=self._execute) …
              
              
                
                  
                  
                  
                      def executemany(self, sql, param_list):
                  
                          return self._execute_with_wrappers(sql, param_list, many=True, executor=self._executemany)
                  
                  
                  
                      def _execute_with_wrappers(self, sql, params, many, executor):
                  
                          context = {'connection': self.db, 'cursor': self}
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 75, in _execute_with_wrappers
          

          
            
              
                
                
                      def executemany(self, sql, param_list):
                
                          return self._execute_with_wrappers(sql, param_list, many=True, executor=self._executemany)
                
                  
                
                      def _execute_with_wrappers(self, sql, params, many, executor):
                
                          context = {'connection': self.db, 'cursor': self}
                
                          for wrapper in reversed(self.db.execute_wrappers):
                
                              executor = functools.partial(wrapper, executor)
                
                
              
              
                        return executor(sql, params, many, context) …
              
              
                
                  
                  
                  
                      def _execute(self, sql, params, *ignored_wrapper_args):
                  
                          self.db.validate_no_broken_transaction()
                  
                          with self.db.wrap_database_errors:
                  
                              if params is None:
                  
                                  # params default might be backend specific.
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    context
                    {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
 'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>}
                  
                
                  
                    executor
                    <bound method CursorWrapper._execute of <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>>
                  
                
                  
                    many
                    False
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
          

          
            
              
                
                
                      def _execute(self, sql, params, *ignored_wrapper_args):
                
                          self.db.validate_no_broken_transaction()
                
                          with self.db.wrap_database_errors:
                
                              if params is None:
                
                                  # params default might be backend specific.
                
                                  return self.cursor.execute(sql)
                
                              else:
                
                
              
              
                                return self.cursor.execute(sql, params) …
              
              
                
                  
                  
                  
                      def _executemany(self, sql, param_list, *ignored_wrapper_args):
                  
                          self.db.validate_no_broken_transaction()
                  
                          with self.db.wrap_database_errors:
                  
                              return self.cursor.executemany(sql, param_list)
                  
                  
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    ignored_wrapper_args
                    (False,
 {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
  'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py, line 90, in __exit__
          

          
            
              
                
                
                              db_exc_type = getattr(self.wrapper.Database, dj_exc_type.__name__)
                
                              if issubclass(exc_type, db_exc_type):
                
                                  dj_exc_value = dj_exc_type(*exc_value.args)
                
                                  # Only set the 'errors_occurred' flag for errors that may make
                
                                  # the connection unusable.
                
                                  if dj_exc_type not in (DataError, IntegrityError):
                
                                      self.wrapper.errors_occurred = True
                
                
              
              
                                raise dj_exc_value.with_traceback(traceback) from exc_value …
              
              
                
                  
                  
                  
                      def __call__(self, func):
                  
                          # Note that we are intentionally not using @wraps here for performance
                  
                          # reasons. Refs #21109.
                  
                          def inner(*args, **kwargs):
                  
                              with self:
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    db_exc_type
                    <class 'sqlite3.IntegrityError'>
                  
                
                  
                    dj_exc_type
                    <class 'django.db.utils.IntegrityError'>
                  
                
                  
                    dj_exc_value
                    IntegrityError('UNIQUE constraint failed: website_useraccount.email')
                  
                
                  
                    exc_type
                    <class 'sqlite3.IntegrityError'>
                  
                
                  
                    exc_value
                    IntegrityError('UNIQUE constraint failed: website_useraccount.email')
                  
                
                  
                    self
                    <django.db.utils.DatabaseErrorWrapper object at 0x15127fcf2e50>
                  
                
                  
                    traceback
                    <traceback object at 0x15127fa73190>
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py, line 84, in _execute
          

          
            
              
                
                
                      def _execute(self, sql, params, *ignored_wrapper_args):
                
                          self.db.validate_no_broken_transaction()
                
                          with self.db.wrap_database_errors:
                
                              if params is None:
                
                                  # params default might be backend specific.
                
                                  return self.cursor.execute(sql)
                
                              else:
                
                
              
              
                                return self.cursor.execute(sql, params) …
              
              
                
                  
                  
                  
                      def _executemany(self, sql, param_list, *ignored_wrapper_args):
                  
                          self.db.validate_no_broken_transaction()
                  
                          with self.db.wrap_database_errors:
                  
                              return self.cursor.executemany(sql, param_list)
                  
                  
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    ignored_wrapper_args
                    (False,
 {'connection': <django.db.backends.sqlite3.base.DatabaseWrapper object at 0x151281041710>,
  'cursor': <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>})
                  
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    self
                    <django.db.backends.utils.CursorDebugWrapper object at 0x15127fb97350>
                  
                
                  
                    sql
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (%s, %s, %s, '
 '%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)')
                  
                
              
            
          
        
      
        
        
          
            /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute
          

          
            
              
                
                
                      This fixes it -- but note that if you want to use a literal "%s" in a query,
                
                      you'll need to use "%%s".
                
                      """
                
                      def execute(self, query, params=None):
                
                          if params is None:
                
                              return Database.Cursor.execute(self, query)
                
                          query = self.convert_query(query)
                
                
              
              
                        return Database.Cursor.execute(self, query, params) …
              
              
                
                  
                  
                  
                      def executemany(self, query, param_list):
                  
                          query = self.convert_query(query)
                  
                          return Database.Cursor.executemany(self, query, param_list)
                  
                  
                  
                      def convert_query(self, query):
                  
              
              
            
          

          
            
                
                    ▶ Local vars
                
            
            
              
                
                  Variable
                  Value
                
              
              
                
                  
                    params
                    ['User1783287314600',
 'user_1783287314600@test.com',
 '',
 'Pass_1783287314600',
 '',
 '',
 '',
 'John',
 'Doe',
 '',
 'Street 123',
 '',
 'United States',
 'TestState',
 'TestCity',
 '0700000000',
 '10000',
 '2026-07-05 21:35:18.845389',
 '2026-07-05 21:35:18.845449']
                  
                
                  
                    query
                    ('INSERT INTO "website_useraccount" ("name", "email", "title", "password", '
 '"birth_day", "birth_month", "birth_year", "first_name", "last_name", '
 '"company", "address1", "address2", "country", "state", "city", '
 '"mobile_number", "zipcode", "created_at", "updated_at") VALUES (?, ?, ?, ?, '
 '?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                  
                
                  
                    self
                    <django.db.backends.sqlite3.base.SQLiteCursorWrapper object at 0x1512807db7d0>
                  
                
              
            
          
        
      
    
  
  

  
    
    
    
    
    Environment:


Request Method: POST
Request URL: https://automationexercise.com/signup

Django Version: 3.2.8
Python Version: 3.7.17
Installed Applications:
['django.contrib.admin',
 'django.contrib.auth',
 'django.contrib.contenttypes',
 'django.contrib.sessions',
 'django.contrib.messages',
 'django.contrib.staticfiles',
 'website',
 'apis',
 'rest_framework']
Installed Middleware:
['django.middleware.security.SecurityMiddleware',
 'django.contrib.sessions.middleware.SessionMiddleware',
 'django.middleware.common.CommonMiddleware',
 'django.middleware.csrf.CsrfViewMiddleware',
 'django.contrib.auth.middleware.AuthenticationMiddleware',
 'django.contrib.messages.middleware.MessageMiddleware',
 'django.middleware.clickjacking.XFrameOptionsMiddleware']



Traceback (most recent call last):
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
    return self.cursor.execute(sql, params)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py", line 423, in execute
    return Database.Cursor.execute(self, query, params)

The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py", line 47, in inner
    response = get_response(request)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py", line 181, in _get_response
    response = wrapped_callback(request, *callback_args, **callback_kwargs)
  File "/home/duhds4uw5648/automation_exercise/website/views.py", line 200, in signup
    account.save()
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 727, in save
    force_update=force_update, update_fields=update_fields)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 765, in save_base
    force_update, using, update_fields,
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 868, in _save_table
    results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py", line 908, in _do_insert
    using=using, raw=raw,
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py", line 85, in manager_method
    return getattr(self.get_queryset(), name)(*args, **kwargs)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py", line 1270, in _insert
    return query.get_compiler(using=using).execute_sql(returning_fields)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py", line 1416, in execute_sql
    cursor.execute(sql, params)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 98, in execute
    return super().execute(sql, params)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 66, in execute
    return self._execute_with_wrappers(sql, params, many=False, executor=self._execute)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 75, in _execute_with_wrappers
    return executor(sql, params, many, context)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
    return self.cursor.execute(sql, params)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py", line 90, in __exit__
    raise dj_exc_value.with_traceback(traceback) from exc_value
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py", line 84, in _execute
    return self.cursor.execute(sql, params)
  File "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py", line 423, in execute
    return Database.Cursor.execute(self, query, params)

Exception Type: IntegrityError at /signup
Exception Value: UNIQUE constraint failed: website_useraccount.email

  
  Share this traceback on a public website
  






  Request information


  
    USER
    AnonymousUser
  

  GET
  
    No GET data
  

  POST
  
    
      
        
          Variable
          Value
        
      
      
        
          
            csrfmiddlewaretoken
            '09nDbFzS1g23E85b6ocEa2pJ3LjiwYObYYZ19q0rIbtrU3z06edwn8WXUEMx2fPw'
          
        
          
            name
            'User1783287314600'
          
        
          
            email_address
            'user_1783287314600@test.com'
          
        
          
            password
            'Pass_1783287314600'
          
        
          
            days
            ''
          
        
          
            months
            ''
          
        
          
            years
            ''
          
        
          
            first_name
            'John'
          
        
          
            last_name
            'Doe'
          
        
          
            company
            ''
          
        
          
            address1
            'Street 123'
          
        
          
            address2
            ''
          
        
          
            country
            'United States'
          
        
          
            state
            'TestState'
          
        
          
            city
            'TestCity'
          
        
          
            zipcode
            '10000'
          
        
          
            mobile_number
            '0700000000'
          
        
          
            form_type
            'create_account'
          
        
      
    
  
  FILES
  
    No FILES data
  


  COOKIES
  
    
      
        
          Variable
          Value
        
      
      
        
          
            csrftoken
            '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'
          
        
          
            FCCDCF
            '%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D'
          
        
          
            __gads
            'ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A'
          
        
          
            __gpi
            'UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA'
          
        
          
            __eoi
            'ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek'
          
        
          
            FCNEC
            '%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D'
          
        
      
    
  

  META
  
    
      
        Variable
        Value
      
    
    
      
        
          CONTENT_LENGTH
          '385'
        
      
        
          CONTENT_TYPE
          'application/x-www-form-urlencoded'
        
      
        
          CSRF_COOKIE
          '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'
        
      
        
          H2PUSH
          'off'
        
      
        
          H2_PUSH
          'off'
        
      
        
          H2_PUSHED
          ''
        
      
        
          H2_PUSHED_ON
          ''
        
      
        
          H2_STREAM_ID
          '107'
        
      
        
          H2_STREAM_TAG
          '1562250-3231-107'
        
      
        
          HTTP2
          'on'
        
      
        
          HTTPS
          'on'
        
      
        
          HTTP_ACCEPT
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
        
      
        
          HTTP_ACCEPT_ENCODING
          'gzip, br'
        
      
        
          HTTP_ACCEPT_LANGUAGE
          'en-US'
        
      
        
          HTTP_CACHE_CONTROL
          'max-age=0'
        
      
        
          HTTP_CDN_LOOP
          'cloudflare; loops=1'
        
      
        
          HTTP_CF_CONNECTING_IP
          '46.217.107.230'
        
      
        
          HTTP_CF_IPCOUNTRY
          'MK'
        
      
        
          HTTP_CF_RAY
          'a1697fae0c2b6f5c-ATH'
        
      
        
          HTTP_CF_VISITOR
          '{"scheme":"https"}'
        
      
        
          HTTP_COOKIE
          ('csrftoken=0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b; '
 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D; '
 '__gads=ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A; '
 '__gpi=UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA; '
 '__eoi=ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek; '
 'FCNEC=%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D')
        
      
        
          HTTP_HOST
          'automationexercise.com'
        
      
        
          HTTP_ORIGIN
          'https://automationexercise.com'
        
      
        
          HTTP_PRIORITY
          'u=0, i'
        
      
        
          HTTP_REFERER
          'https://automationexercise.com/signup'
        
      
        
          HTTP_SEC_CH_UA
          '"HeadlessChrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"'
        
      
        
          HTTP_SEC_CH_UA_MOBILE
          '?0'
        
      
        
          HTTP_SEC_CH_UA_PLATFORM
          '"Windows"'
        
      
        
          HTTP_SEC_FETCH_DEST
          'document'
        
      
        
          HTTP_SEC_FETCH_MODE
          'navigate'
        
      
        
          HTTP_SEC_FETCH_SITE
          'same-origin'
        
      
        
          HTTP_SEC_FETCH_USER
          '?1'
        
      
        
          HTTP_UPGRADE_INSECURE_REQUESTS
          '1'
        
      
        
          HTTP_USER_AGENT
          ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like '
 'Gecko) Chrome/149.0.7827.55 Safari/537.36')
        
      
        
          HTTP_X_FORWARDED_PROTO
          'https'
        
      
        
          HTTP_X_HTTPS
          '1'
        
      
        
          PASSENGER_CONNECT_PASSWORD
          '********************'
        
      
        
          PATH_INFO
          '/signup'
        
      
        
          QUERY_STRING
          ''
        
      
        
          REMOTE_ADDR
          '46.217.107.230'
        
      
        
          REMOTE_PORT
          '11136'
        
      
        
          REQUEST_METHOD
          'POST'
        
      
        
          REQUEST_URI
          '/signup'
        
      
        
          SCRIPT_NAME
          ''
        
      
        
          SCRIPT_URI
          'https://automationexercise.com/signup'
        
      
        
          SCRIPT_URL
          '/signup'
        
      
        
          SERVER_NAME
          'automationexercise.com'
        
      
        
          SERVER_PORT
          '443'
        
      
        
          SERVER_PROTOCOL
          'HTTP/1.1'
        
      
        
          SERVER_SOFTWARE
          ('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 '
 'Phusion_Passenger/6.1.2')
        
      
        
          SSL_TLS_SNI
          'automationexercise.com'
        
      
        
          UNIQUE_ID
          'akrOFotkVoenN9TTA-byLgAAEh0'
        
      
        
          USER_ID
          '8307509'
        
      
        
          passenger.hijack
          '********************'
        
      
        
          wsgi.errors
          <_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>
        
      
        
          wsgi.input
          <_io.BufferedReader name=15>
        
      
        
          wsgi.multiprocess
          True
        
      
        
          wsgi.multithread
          False
        
      
        
          wsgi.run_once
          False
        
      
        
          wsgi.url_scheme
          'https'
        
      
        
          wsgi.version
          (1, 0)
        
      
    
  


  Settings
  Using settings module automation_exercise.settings
  
    
      
        Setting
        Value
      
    
    
      
        
          ABSOLUTE_URL_OVERRIDES
          {}
        
      
        
          ADMINS
          []
        
      
        
          ALLOWED_HOSTS
          ['*']
        
      
        
          APPEND_SLASH
          True
        
      
        
          AUTHENTICATION_BACKENDS
          ['django.contrib.auth.backends.ModelBackend']
        
      
        
          AUTH_PASSWORD_VALIDATORS
          '********************'
        
      
        
          AUTH_USER_MODEL
          'auth.User'
        
      
        
          BASE_DIR
          PosixPath('/home/duhds4uw5648/automation_exercise')
        
      
        
          CACHES
          {'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}}
        
      
        
          CACHE_MIDDLEWARE_ALIAS
          'default'
        
      
        
          CACHE_MIDDLEWARE_KEY_PREFIX
          '********************'
        
      
        
          CACHE_MIDDLEWARE_SECONDS
          600
        
      
        
          CSRF_COOKIE_AGE
          31449600
        
      
        
          CSRF_COOKIE_DOMAIN
          None
        
      
        
          CSRF_COOKIE_HTTPONLY
          False
        
      
        
          CSRF_COOKIE_NAME
          'csrftoken'
        
      
        
          CSRF_COOKIE_PATH
          '/'
        
      
        
          CSRF_COOKIE_SAMESITE
          'Lax'
        
      
        
          CSRF_COOKIE_SECURE
          False
        
      
        
          CSRF_FAILURE_VIEW
          'django.views.csrf.csrf_failure'
        
      
        
          CSRF_HEADER_NAME
          'HTTP_X_CSRFTOKEN'
        
      
        
          CSRF_TRUSTED_ORIGINS
          []
        
      
        
          CSRF_USE_SESSIONS
          False
        
      
        
          DATABASES
          {'default': {'ATOMIC_REQUESTS': False,
             'AUTOCOMMIT': True,
             'CONN_MAX_AGE': 0,
             'ENGINE': 'django.db.backends.sqlite3',
             'HOST': '',
             'NAME': PosixPath('/home/duhds4uw5648/automation_exercise/db.sqlite3'),
             'OPTIONS': {},
             'PASSWORD': '********************',
             'PORT': '',
             'TEST': {'CHARSET': None,
                      'COLLATION': None,
                      'MIGRATE': True,
                      'MIRROR': None,
                      'NAME': None},
             'TIME_ZONE': None,
             'USER': ''}}
        
      
        
          DATABASE_ROUTERS
          []
        
      
        
          DATA_UPLOAD_MAX_MEMORY_SIZE
          2621440
        
      
        
          DATA_UPLOAD_MAX_NUMBER_FIELDS
          1000
        
      
        
          DATETIME_FORMAT
          'N j, Y, P'
        
      
        
          DATETIME_INPUT_FORMATS
          ['%Y-%m-%d %H:%M:%S',
 '%Y-%m-%d %H:%M:%S.%f',
 '%Y-%m-%d %H:%M',
 '%m/%d/%Y %H:%M:%S',
 '%m/%d/%Y %H:%M:%S.%f',
 '%m/%d/%Y %H:%M',
 '%m/%d/%y %H:%M:%S',
 '%m/%d/%y %H:%M:%S.%f',
 '%m/%d/%y %H:%M']
        
      
        
          DATE_FORMAT
          'N j, Y'
        
      
        
          DATE_INPUT_FORMATS
          ['%Y-%m-%d',
 '%m/%d/%Y',
 '%m/%d/%y',
 '%b %d %Y',
 '%b %d, %Y',
 '%d %b %Y',
 '%d %b, %Y',
 '%B %d %Y',
 '%B %d, %Y',
 '%d %B %Y',
 '%d %B, %Y']
        
      
        
          DEBUG
          True
        
      
        
          DEBUG_PROPAGATE_EXCEPTIONS
          False
        
      
        
          DECIMAL_SEPARATOR
          '.'
        
      
        
          DEFAULT_AUTO_FIELD
          'django.db.models.BigAutoField'
        
      
        
          DEFAULT_CHARSET
          'utf-8'
        
      
        
          DEFAULT_EXCEPTION_REPORTER
          'django.views.debug.ExceptionReporter'
        
      
        
          DEFAULT_EXCEPTION_REPORTER_FILTER
          'django.views.debug.SafeExceptionReporterFilter'
        
      
        
          DEFAULT_FILE_STORAGE
          'django.core.files.storage.FileSystemStorage'
        
      
        
          DEFAULT_FROM_EMAIL
          'webmaster@localhost'
        
      
        
          DEFAULT_HASHING_ALGORITHM
          'sha256'
        
      
        
          DEFAULT_INDEX_TABLESPACE
          ''
        
      
        
          DEFAULT_TABLESPACE
          ''
        
      
        
          DISALLOWED_USER_AGENTS
          []
        
      
        
          EMAIL_BACKEND
          'django.core.mail.backends.smtp.EmailBackend'
        
      
        
          EMAIL_HOST
          'localhost'
        
      
        
          EMAIL_HOST_PASSWORD
          '********************'
        
      
        
          EMAIL_HOST_USER
          ''
        
      
        
          EMAIL_PORT
          25
        
      
        
          EMAIL_SSL_CERTFILE
          None
        
      
        
          EMAIL_SSL_KEYFILE
          '********************'
        
      
        
          EMAIL_SUBJECT_PREFIX
          '[Django] '
        
      
        
          EMAIL_TIMEOUT
          None
        
      
        
          EMAIL_USE_LOCALTIME
          False
        
      
        
          EMAIL_USE_SSL
          False
        
      
        
          EMAIL_USE_TLS
          False
        
      
        
          FILE_UPLOAD_DIRECTORY_PERMISSIONS
          None
        
      
        
          FILE_UPLOAD_HANDLERS
          ['django.core.files.uploadhandler.MemoryFileUploadHandler',
 'django.core.files.uploadhandler.TemporaryFileUploadHandler']
        
      
        
          FILE_UPLOAD_MAX_MEMORY_SIZE
          2621440
        
      
        
          FILE_UPLOAD_PERMISSIONS
          420
        
      
        
          FILE_UPLOAD_TEMP_DIR
          None
        
      
        
          FIRST_DAY_OF_WEEK
          0
        
      
        
          FIXTURE_DIRS
          []
        
      
        
          FORCE_SCRIPT_NAME
          None
        
      
        
          FORMAT_MODULE_PATH
          None
        
      
        
          FORM_RENDERER
          'django.forms.renderers.DjangoTemplates'
        
      
        
          IGNORABLE_404_URLS
          []
        
      
        
          INSTALLED_APPS
          ['django.contrib.admin',
 'django.contrib.auth',
 'django.contrib.contenttypes',
 'django.contrib.sessions',
 'django.contrib.messages',
 'django.contrib.staticfiles',
 'website',
 'apis',
 'rest_framework']
        
      
        
          INTERNAL_IPS
          []
        
      
        
          LANGUAGES
          [('af', 'Afrikaans'),
 ('ar', 'Arabic'),
 ('ar-dz', 'Algerian Arabic'),
 ('ast', 'Asturian'),
 ('az', 'Azerbaijani'),
 ('bg', 'Bulgarian'),
 ('be', 'Belarusian'),
 ('bn', 'Bengali'),
 ('br', 'Breton'),
 ('bs', 'Bosnian'),
 ('ca', 'Catalan'),
 ('cs', 'Czech'),
 ('cy', 'Welsh'),
 ('da', 'Danish'),
 ('de', 'German'),
 ('dsb', 'Lower Sorbian'),
 ('el', 'Greek'),
 ('en', 'English'),
 ('en-au', 'Australian English'),
 ('en-gb', 'British English'),
 ('eo', 'Esperanto'),
 ('es', 'Spanish'),
 ('es-ar', 'Argentinian Spanish'),
 ('es-co', 'Colombian Spanish'),
 ('es-mx', 'Mexican Spanish'),
 ('es-ni', 'Nicaraguan Spanish'),
 ('es-ve', 'Venezuelan Spanish'),
 ('et', 'Estonian'),
 ('eu', 'Basque'),
 ('fa', 'Persian'),
 ('fi', 'Finnish'),
 ('fr', 'French'),
 ('fy', 'Frisian'),
 ('ga', 'Irish'),
 ('gd', 'Scottish Gaelic'),
 ('gl', 'Galician'),
 ('he', 'Hebrew'),
 ('hi', 'Hindi'),
 ('hr', 'Croatian'),
 ('hsb', 'Upper Sorbian'),
 ('hu', 'Hungarian'),
 ('hy', 'Armenian'),
 ('ia', 'Interlingua'),
 ('id', 'Indonesian'),
 ('ig', 'Igbo'),
 ('io', 'Ido'),
 ('is', 'Icelandic'),
 ('it', 'Italian'),
 ('ja', 'Japanese'),
 ('ka', 'Georgian'),
 ('kab', 'Kabyle'),
 ('kk', 'Kazakh'),
 ('km', 'Khmer'),
 ('kn', 'Kannada'),
 ('ko', 'Korean'),
 ('ky', 'Kyrgyz'),
 ('lb', 'Luxembourgish'),
 ('lt', 'Lithuanian'),
 ('lv', 'Latvian'),
 ('mk', 'Macedonian'),
 ('ml', 'Malayalam'),
 ('mn', 'Mongolian'),
 ('mr', 'Marathi'),
 ('my', 'Burmese'),
 ('nb', 'Norwegian Bokmål'),
 ('ne', 'Nepali'),
 ('nl', 'Dutch'),
 ('nn', 'Norwegian Nynorsk'),
 ('os', 'Ossetic'),
 ('pa', 'Punjabi'),
 ('pl', 'Polish'),
 ('pt', 'Portuguese'),
 ('pt-br', 'Brazilian Portuguese'),
 ('ro', 'Romanian'),
 ('ru', 'Russian'),
 ('sk', 'Slovak'),
 ('sl', 'Slovenian'),
 ('sq', 'Albanian'),
 ('sr', 'Serbian'),
 ('sr-latn', 'Serbian Latin'),
 ('sv', 'Swedish'),
 ('sw', 'Swahili'),
 ('ta', 'Tamil'),
 ('te', 'Telugu'),
 ('tg', 'Tajik'),
 ('th', 'Thai'),
 ('tk', 'Turkmen'),
 ('tr', 'Turkish'),
 ('tt', 'Tatar'),
 ('udm', 'Udmurt'),
 ('uk', 'Ukrainian'),
 ('ur', 'Urdu'),
 ('uz', 'Uzbek'),
 ('vi', 'Vietnamese'),
 ('zh-hans', 'Simplified Chinese'),
 ('zh-hant', 'Traditional Chinese')]
        
      
        
          LANGUAGES_BIDI
          ['he', 'ar', 'ar-dz', 'fa', 'ur']
        
      
        
          LANGUAGE_CODE
          'en-us'
        
      
        
          LANGUAGE_COOKIE_AGE
          None
        
      
        
          LANGUAGE_COOKIE_DOMAIN
          None
        
      
        
          LANGUAGE_COOKIE_HTTPONLY
          False
        
      
        
          LANGUAGE_COOKIE_NAME
          'django_language'
        
      
        
          LANGUAGE_COOKIE_PATH
          '/'
        
      
        
          LANGUAGE_COOKIE_SAMESITE
          None
        
      
        
          LANGUAGE_COOKIE_SECURE
          False
        
      
        
          LOCALE_PATHS
          []
        
      
        
          LOGGING
          {}
        
      
        
          LOGGING_CONFIG
          'logging.config.dictConfig'
        
      
        
          LOGIN_REDIRECT_URL
          '/accounts/profile/'
        
      
        
          LOGIN_URL
          '/accounts/login/'
        
      
        
          LOGOUT_REDIRECT_URL
          None
        
      
        
          MANAGERS
          []
        
      
        
          MEDIA_ROOT
          ''
        
      
        
          MEDIA_URL
          '/'
        
      
        
          MESSAGE_STORAGE
          'django.contrib.messages.storage.fallback.FallbackStorage'
        
      
        
          MIDDLEWARE
          ['django.middleware.security.SecurityMiddleware',
 'django.contrib.sessions.middleware.SessionMiddleware',
 'django.middleware.common.CommonMiddleware',
 'django.middleware.csrf.CsrfViewMiddleware',
 'django.contrib.auth.middleware.AuthenticationMiddleware',
 'django.contrib.messages.middleware.MessageMiddleware',
 'django.middleware.clickjacking.XFrameOptionsMiddleware']
        
      
        
          MIGRATION_MODULES
          {}
        
      
        
          MONTH_DAY_FORMAT
          'F j'
        
      
        
          NUMBER_GROUPING
          0
        
      
        
          PASSWORD_HASHERS
          '********************'
        
      
        
          PASSWORD_RESET_TIMEOUT
          '********************'
        
      
        
          PASSWORD_RESET_TIMEOUT_DAYS
          '********************'
        
      
        
          PREPEND_WWW
          False
        
      
        
          ROOT_URLCONF
          'automation_exercise.urls'
        
      
        
          SECRET_KEY
          '********************'
        
      
        
          SECURE_BROWSER_XSS_FILTER
          False
        
      
        
          SECURE_CONTENT_TYPE_NOSNIFF
          True
        
      
        
          SECURE_HSTS_INCLUDE_SUBDOMAINS
          False
        
      
        
          SECURE_HSTS_PRELOAD
          False
        
      
        
          SECURE_HSTS_SECONDS
          0
        
      
        
          SECURE_PROXY_SSL_HEADER
          None
        
      
        
          SECURE_REDIRECT_EXEMPT
          []
        
      
        
          SECURE_REFERRER_POLICY
          'same-origin'
        
      
        
          SECURE_SSL_HOST
          None
        
      
        
          SECURE_SSL_REDIRECT
          False
        
      
        
          SERVER_EMAIL
          'root@localhost'
        
      
        
          SESSION_CACHE_ALIAS
          'default'
        
      
        
          SESSION_COOKIE_AGE
          1209600
        
      
        
          SESSION_COOKIE_DOMAIN
          None
        
      
        
          SESSION_COOKIE_HTTPONLY
          True
        
      
        
          SESSION_COOKIE_NAME
          'sessionid'
        
      
        
          SESSION_COOKIE_PATH
          '/'
        
      
        
          SESSION_COOKIE_SAMESITE
          'Lax'
        
      
        
          SESSION_COOKIE_SECURE
          False
        
      
        
          SESSION_ENGINE
          'django.contrib.sessions.backends.db'
        
      
        
          SESSION_EXPIRE_AT_BROWSER_CLOSE
          False
        
      
        
          SESSION_FILE_PATH
          None
        
      
        
          SESSION_SAVE_EVERY_REQUEST
          False
        
      
        
          SESSION_SERIALIZER
          'django.contrib.sessions.serializers.JSONSerializer'
        
      
        
          SETTINGS_MODULE
          'automation_exercise.settings'
        
      
        
          SHORT_DATETIME_FORMAT
          'm/d/Y P'
        
      
        
          SHORT_DATE_FORMAT
          'm/d/Y'
        
      
        
          SIGNING_BACKEND
          'django.core.signing.TimestampSigner'
        
      
        
          SILENCED_SYSTEM_CHECKS
          []
        
      
        
          STATICFILES_DIRS
          []
        
      
        
          STATICFILES_FINDERS
          ['django.contrib.staticfiles.finders.FileSystemFinder',
 'django.contrib.staticfiles.finders.AppDirectoriesFinder']
        
      
        
          STATICFILES_STORAGE
          'django.contrib.staticfiles.storage.StaticFilesStorage'
        
      
        
          STATIC_ROOT
          '/home/duhds4uw5648/automation_exercise/static'
        
      
        
          STATIC_URL
          '/static/'
        
      
        
          TEMPLATES
          [{'APP_DIRS': True,
  'BACKEND': 'django.template.backends.django.DjangoTemplates',
  'DIRS': [],
  'OPTIONS': {'context_processors': ['django.template.context_processors.debug',
                                     'django.template.context_processors.request',
                                     'django.contrib.auth.context_processors.auth',
                                     'django.contrib.messages.context_processors.messages']}}]
        
      
        
          TEST_NON_SERIALIZED_APPS
          []
        
      
        
          TEST_RUNNER
          'django.test.runner.DiscoverRunner'
        
      
        
          THOUSAND_SEPARATOR
          ','
        
      
        
          TIME_FORMAT
          'P'
        
      
        
          TIME_INPUT_FORMATS
          ['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']
        
      
        
          TIME_ZONE
          'Asia/Kolkata'
        
      
        
          USE_I18N
          True
        
      
        
          USE_L10N
          True
        
      
        
          USE_THOUSAND_SEPARATOR
          False
        
      
        
          USE_TZ
          True
        
      
        
          USE_X_FORWARDED_HOST
          False
        
      
        
          USE_X_FORWARDED_PORT
          False
        
      
        
          WSGI_APPLICATION
          'automation_exercise.wsgi.application'
        
      
        
          X_FRAME_OPTIONS
          'DENY'
        
      
        
          YEAR_MONTH_FORMAT
          'F Y'
        
      
    
  



  
    
      You’re seeing this error because you have DEBUG = True in your
      Django settings file. Change that to False, and Django will
      display a standard page generated by the handler for this status code.
    
  




"

```

```yaml
- heading "IntegrityError at /signup" [level=1]
- text: "UNIQUE constraint failed: website_useraccount.email"
- table:
  - rowgroup:
    - 'row "Request Method: POST"':
      - rowheader "Request Method:"
      - cell "POST"
    - 'row "Request URL: https://automationexercise.com/signup"':
      - rowheader "Request URL:"
      - cell "https://automationexercise.com/signup"
    - 'row "Django Version: 3.2.8"':
      - rowheader "Django Version:"
      - cell "3.2.8"
    - 'row "Exception Type: IntegrityError"':
      - rowheader "Exception Type:"
      - cell "IntegrityError"
    - 'row "Exception Value: UNIQUE constraint failed: website_useraccount.email"':
      - rowheader "Exception Value:"
      - 'cell "UNIQUE constraint failed: website_useraccount.email"'
    - 'row "Exception Location: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute"':
      - rowheader "Exception Location:"
      - cell "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py, line 423, in execute"
    - 'row "Python Executable: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin"':
      - rowheader "Python Executable:"
      - cell "/home/duhds4uw5648/virtualenv/automation_exercise/3.7/bin/python3.7_bin"
    - 'row "Python Version: 3.7.17"':
      - rowheader "Python Version:"
      - cell "3.7.17"
    - 'row "Python Path: [''/home/duhds4uw5648/automation_exercise'', ''/opt/alt/ruby27/share/passenger/helper-scripts'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload'', ''/opt/alt/python37/lib64/python3.7'', ''/opt/alt/python37/lib/python3.7'', ''/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages'', ''/home/duhds4uw5648/automation_exercise'']"':
      - rowheader "Python Path:"
      - cell "['/home/duhds4uw5648/automation_exercise', '/opt/alt/ruby27/share/passenger/helper-scripts', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python37.zip', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib64/python3.7/lib-dynload', '/opt/alt/python37/lib64/python3.7', '/opt/alt/python37/lib/python3.7', '/home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages', '/home/duhds4uw5648/automation_exercise']"
    - 'row "Server time: Mon, 06 Jul 2026 03:05:19 +0530"':
      - rowheader "Server time:"
      - cell "Mon, 06 Jul 2026 03:05:19 +0530"
- heading "Traceback Switch to copy-and-paste view" [level=2]:
  - text: Traceback
  - link "Switch to copy-and-paste view":
    - /url: "#"
- list:
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 84, in _execute"
    - list:
      - listitem: return self.cursor.execute(sql, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py
    - text: ", line 423, in execute"
    - list:
      - listitem: return Database.Cursor.execute(self, query, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - 'heading "The above exception (UNIQUE constraint failed: website_useraccount.email) was the direct cause of the following exception:" [level=3]'
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/exception.py
    - text: ", line 47, in inner"
    - list:
      - listitem: response = get_response(request) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/core/handlers/base.py
    - text: ", line 181, in _get_response"
    - list:
      - listitem: response = wrapped_callback(request, *callback_args, **callback_kwargs) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/automation_exercise/website/views.py
    - text: ", line 200, in signup"
    - list:
      - listitem: account.save() …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
    - text: ", line 727, in save"
    - list:
      - listitem: force_update=force_update, update_fields=update_fields) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
    - text: ", line 765, in save_base"
    - list:
      - listitem: force_update, using, update_fields, …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
    - text: ", line 868, in _save_table"
    - list:
      - listitem: results = self._do_insert(cls._base_manager, using, fields, returning_fields, raw) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/base.py
    - text: ", line 908, in _do_insert"
    - list:
      - listitem: using=using, raw=raw, …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/manager.py
    - text: ", line 85, in manager_method"
    - list:
      - listitem: return getattr(self.get_queryset(), name)(*args, **kwargs) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/query.py
    - text: ", line 1270, in _insert"
    - list:
      - listitem: return query.get_compiler(using=using).execute_sql(returning_fields) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/models/sql/compiler.py
    - text: ", line 1416, in execute_sql"
    - list:
      - listitem: cursor.execute(sql, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 98, in execute"
    - list:
      - listitem: return super().execute(sql, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 66, in execute"
    - list:
      - listitem: return self._execute_with_wrappers(sql, params, many=False, executor=self._execute) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 75, in _execute_with_wrappers"
    - list:
      - listitem: return executor(sql, params, many, context) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 84, in _execute"
    - list:
      - listitem: return self.cursor.execute(sql, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/utils.py
    - text: ", line 90, in __exit__"
    - list:
      - listitem: raise dj_exc_value.with_traceback(traceback) from exc_value …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/utils.py
    - text: ", line 84, in _execute"
    - list:
      - listitem: return self.cursor.execute(sql, params) …
    - link "▶ Local vars":
      - /url: "#"
  - listitem:
    - code: /home/duhds4uw5648/virtualenv/automation_exercise/3.7/lib/python3.7/site-packages/django/db/backends/sqlite3/base.py
    - text: ", line 423, in execute"
    - list:
      - listitem: return Database.Cursor.execute(self, query, params) …
    - link "▶ Local vars":
      - /url: "#"
- heading "Request information" [level=2]
- heading "USER" [level=3]
- paragraph: AnonymousUser
- heading "GET" [level=3]
- paragraph: No GET data
- heading "POST" [level=3]
- table:
  - rowgroup:
    - row "Variable Value":
      - columnheader "Variable"
      - columnheader "Value"
  - rowgroup:
    - row "csrfmiddlewaretoken '09nDbFzS1g23E85b6ocEa2pJ3LjiwYObYYZ19q0rIbtrU3z06edwn8WXUEMx2fPw'":
      - cell "csrfmiddlewaretoken"
      - cell "'09nDbFzS1g23E85b6ocEa2pJ3LjiwYObYYZ19q0rIbtrU3z06edwn8WXUEMx2fPw'"
    - row "name 'User1783287314600'":
      - cell "name"
      - cell "'User1783287314600'"
    - row "email_address 'user_1783287314600@test.com'":
      - cell "email_address"
      - cell "'user_1783287314600@test.com'"
    - row "password 'Pass_1783287314600'":
      - cell "password"
      - cell "'Pass_1783287314600'"
    - row "days ''":
      - cell "days"
      - cell "''"
    - row "months ''":
      - cell "months"
      - cell "''"
    - row "years ''":
      - cell "years"
      - cell "''"
    - row "first_name 'John'":
      - cell "first_name"
      - cell "'John'"
    - row "last_name 'Doe'":
      - cell "last_name"
      - cell "'Doe'"
    - row "company ''":
      - cell "company"
      - cell "''"
    - row "address1 'Street 123'":
      - cell "address1"
      - cell "'Street 123'"
    - row "address2 ''":
      - cell "address2"
      - cell "''"
    - row "country 'United States'":
      - cell "country"
      - cell "'United States'"
    - row "state 'TestState'":
      - cell "state"
      - cell "'TestState'"
    - row "city 'TestCity'":
      - cell "city"
      - cell "'TestCity'"
    - row "zipcode '10000'":
      - cell "zipcode"
      - cell "'10000'"
    - row "mobile_number '0700000000'":
      - cell "mobile_number"
      - cell "'0700000000'"
    - row "form_type 'create_account'":
      - cell "form_type"
      - cell "'create_account'"
- heading "FILES" [level=3]
- paragraph: No FILES data
- heading "COOKIES" [level=3]
- table:
  - rowgroup:
    - row "Variable Value":
      - columnheader "Variable"
      - columnheader "Value"
  - rowgroup:
    - row "csrftoken '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'":
      - cell "csrftoken"
      - cell "'0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'"
    - row "FCCDCF '%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D'":
      - cell "FCCDCF"
      - cell "'%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D'"
    - row "__gads 'ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A'":
      - cell "__gads"
      - cell "'ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A'"
    - row "__gpi 'UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA'":
      - cell "__gpi"
      - cell "'UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA'"
    - row "__eoi 'ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek'":
      - cell "__eoi"
      - cell "'ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek'"
    - row "FCNEC '%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D'":
      - cell "FCNEC"
      - cell "'%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D'"
- heading "META" [level=3]
- table:
  - rowgroup:
    - row "Variable Value":
      - columnheader "Variable"
      - columnheader "Value"
  - rowgroup:
    - row "CONTENT_LENGTH '385'":
      - cell "CONTENT_LENGTH"
      - cell "'385'"
    - row "CONTENT_TYPE 'application/x-www-form-urlencoded'":
      - cell "CONTENT_TYPE"
      - cell "'application/x-www-form-urlencoded'"
    - row "CSRF_COOKIE '0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'":
      - cell "CSRF_COOKIE"
      - cell "'0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b'"
    - row "H2PUSH 'off'":
      - cell "H2PUSH"
      - cell "'off'"
    - row "H2_PUSH 'off'":
      - cell "H2_PUSH"
      - cell "'off'"
    - row "H2_PUSHED ''":
      - cell "H2_PUSHED"
      - cell "''"
    - row "H2_PUSHED_ON ''":
      - cell "H2_PUSHED_ON"
      - cell "''"
    - row "H2_STREAM_ID '107'":
      - cell "H2_STREAM_ID"
      - cell "'107'"
    - row "H2_STREAM_TAG '1562250-3231-107'":
      - cell "H2_STREAM_TAG"
      - cell "'1562250-3231-107'"
    - row "HTTP2 'on'":
      - cell "HTTP2"
      - cell "'on'"
    - row "HTTPS 'on'":
      - cell "HTTPS"
      - cell "'on'"
    - row "HTTP_ACCEPT 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'":
      - cell "HTTP_ACCEPT"
      - cell "'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'"
    - row "HTTP_ACCEPT_ENCODING 'gzip, br'":
      - cell "HTTP_ACCEPT_ENCODING"
      - cell "'gzip, br'"
    - row "HTTP_ACCEPT_LANGUAGE 'en-US'":
      - cell "HTTP_ACCEPT_LANGUAGE"
      - cell "'en-US'"
    - row "HTTP_CACHE_CONTROL 'max-age=0'":
      - cell "HTTP_CACHE_CONTROL"
      - cell "'max-age=0'"
    - row "HTTP_CDN_LOOP 'cloudflare; loops=1'":
      - cell "HTTP_CDN_LOOP"
      - cell "'cloudflare; loops=1'"
    - row "HTTP_CF_CONNECTING_IP '46.217.107.230'":
      - cell "HTTP_CF_CONNECTING_IP"
      - cell "'46.217.107.230'"
    - row "HTTP_CF_IPCOUNTRY 'MK'":
      - cell "HTTP_CF_IPCOUNTRY"
      - cell "'MK'"
    - row "HTTP_CF_RAY 'a1697fae0c2b6f5c-ATH'":
      - cell "HTTP_CF_RAY"
      - cell "'a1697fae0c2b6f5c-ATH'"
    - 'row "HTTP_CF_VISITOR ''{\"scheme\":\"https\"}''"':
      - cell "HTTP_CF_VISITOR"
      - 'cell "''{\"scheme\":\"https\"}''"'
    - row "HTTP_COOKIE ('csrftoken=0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b; ' 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D; ' '__gads=ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A; ' '__gpi=UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA; ' '__eoi=ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek; ' 'FCNEC=%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D')":
      - cell "HTTP_COOKIE"
      - cell "('csrftoken=0Xw5C0mBHfqb65i4O2eYQW41obsGnCZQYM8tALNaoaRzm0MTOSfQ32Bff4VVTT0b; ' 'FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%228674de75-6505-45f5-bf68-a2eb3c818d57%5C%22%2C%5B1783287316%2C763000000%5D%5D%22%5D%5D%5D; ' '__gads=ID=2d43defe8eaf2f19:T=1783287316:RT=1783287316:S=ALNI_Masx-FM1jCrCUr1fY5a0M4qIYe_0A; ' '__gpi=UID=000014150473d3e3:T=1783287316:RT=1783287316:S=ALNI_MYFREYKewBSW04EH9tAr-sOY76jtA; ' '__eoi=ID=9922de4947ac28c6:T=1783287316:RT=1783287316:S=AA-AfjZ2cr-aiPtSdBle96qxeaek; ' 'FCNEC=%5B%5B%22AKsRol9BzLNLICMIp8KvKiWmSLKofdEIIdHpGeWBx0s29LJjQIbtR5EkLKKcwc9jbjN-O56pOYgDQ2DmRRkcrro51tmZMWIbS3AwZrEaPN4ALAFJn9aMvMRLshkHEh6Q4VEimoH74-98LecrfM256ELMv9SJGS9cXA%3D%3D%22%5D%5D')"
    - row "HTTP_HOST 'automationexercise.com'":
      - cell "HTTP_HOST"
      - cell "'automationexercise.com'"
    - row "HTTP_ORIGIN 'https://automationexercise.com'":
      - cell "HTTP_ORIGIN"
      - cell "'https://automationexercise.com'"
    - row "HTTP_PRIORITY 'u=0, i'":
      - cell "HTTP_PRIORITY"
      - cell "'u=0, i'"
    - row "HTTP_REFERER 'https://automationexercise.com/signup'":
      - cell "HTTP_REFERER"
      - cell "'https://automationexercise.com/signup'"
    - row "HTTP_SEC_CH_UA '\"HeadlessChrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"'":
      - cell "HTTP_SEC_CH_UA"
      - cell "'\"HeadlessChrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"'"
    - row "HTTP_SEC_CH_UA_MOBILE '?0'":
      - cell "HTTP_SEC_CH_UA_MOBILE"
      - cell "'?0'"
    - row "HTTP_SEC_CH_UA_PLATFORM '\"Windows\"'":
      - cell "HTTP_SEC_CH_UA_PLATFORM"
      - cell "'\"Windows\"'"
    - row "HTTP_SEC_FETCH_DEST 'document'":
      - cell "HTTP_SEC_FETCH_DEST"
      - cell "'document'"
    - row "HTTP_SEC_FETCH_MODE 'navigate'":
      - cell "HTTP_SEC_FETCH_MODE"
      - cell "'navigate'"
    - row "HTTP_SEC_FETCH_SITE 'same-origin'":
      - cell "HTTP_SEC_FETCH_SITE"
      - cell "'same-origin'"
    - row "HTTP_SEC_FETCH_USER '?1'":
      - cell "HTTP_SEC_FETCH_USER"
      - cell "'?1'"
    - row "HTTP_UPGRADE_INSECURE_REQUESTS '1'":
      - cell "HTTP_UPGRADE_INSECURE_REQUESTS"
      - cell "'1'"
    - row "HTTP_USER_AGENT ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like ' 'Gecko) Chrome/149.0.7827.55 Safari/537.36')":
      - cell "HTTP_USER_AGENT"
      - cell "('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like ' 'Gecko) Chrome/149.0.7827.55 Safari/537.36')"
    - row "HTTP_X_FORWARDED_PROTO 'https'":
      - cell "HTTP_X_FORWARDED_PROTO"
      - cell "'https'"
    - row "HTTP_X_HTTPS '1'":
      - cell "HTTP_X_HTTPS"
      - cell "'1'"
    - row "PASSENGER_CONNECT_PASSWORD '********************'":
      - cell "PASSENGER_CONNECT_PASSWORD"
      - cell "'********************'"
    - row "PATH_INFO '/signup'":
      - cell "PATH_INFO"
      - cell "'/signup'"
    - row "QUERY_STRING ''":
      - cell "QUERY_STRING"
      - cell "''"
    - row "REMOTE_ADDR '46.217.107.230'":
      - cell "REMOTE_ADDR"
      - cell "'46.217.107.230'"
    - row "REMOTE_PORT '11136'":
      - cell "REMOTE_PORT"
      - cell "'11136'"
    - row "REQUEST_METHOD 'POST'":
      - cell "REQUEST_METHOD"
      - cell "'POST'"
    - row "REQUEST_URI '/signup'":
      - cell "REQUEST_URI"
      - cell "'/signup'"
    - row "SCRIPT_NAME ''":
      - cell "SCRIPT_NAME"
      - cell "''"
    - row "SCRIPT_URI 'https://automationexercise.com/signup'":
      - cell "SCRIPT_URI"
      - cell "'https://automationexercise.com/signup'"
    - row "SCRIPT_URL '/signup'":
      - cell "SCRIPT_URL"
      - cell "'/signup'"
    - row "SERVER_NAME 'automationexercise.com'":
      - cell "SERVER_NAME"
      - cell "'automationexercise.com'"
    - row "SERVER_PORT '443'":
      - cell "SERVER_PORT"
      - cell "'443'"
    - row "SERVER_PROTOCOL 'HTTP/1.1'":
      - cell "SERVER_PROTOCOL"
      - cell "'HTTP/1.1'"
    - row "SERVER_SOFTWARE ('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 ' 'Phusion_Passenger/6.1.2')":
      - cell "SERVER_SOFTWARE"
      - cell "('Apache/2.4.68 (cPanel) OpenSSL/1.1.1k mod_bwlimited/1.4 ' 'Phusion_Passenger/6.1.2')"
    - row "SSL_TLS_SNI 'automationexercise.com'":
      - cell "SSL_TLS_SNI"
      - cell "'automationexercise.com'"
    - row "UNIQUE_ID 'akrOFotkVoenN9TTA-byLgAAEh0'":
      - cell "UNIQUE_ID"
      - cell "'akrOFotkVoenN9TTA-byLgAAEh0'"
    - row "USER_ID '8307509'":
      - cell "USER_ID"
      - cell "'8307509'"
    - row "passenger.hijack '********************'":
      - cell "passenger.hijack"
      - cell "'********************'"
    - row "wsgi.errors <_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>":
      - cell "wsgi.errors"
      - cell "<_io.TextIOWrapper name='<stderr>' mode='w' encoding='UTF-8'>"
    - row "wsgi.input <_io.BufferedReader name=15>":
      - cell "wsgi.input"
      - cell "<_io.BufferedReader name=15>"
    - row "wsgi.multiprocess True":
      - cell "wsgi.multiprocess"
      - cell "True"
    - row "wsgi.multithread False":
      - cell "wsgi.multithread"
      - cell "False"
    - row "wsgi.run_once False":
      - cell "wsgi.run_once"
      - cell "False"
    - row "wsgi.url_scheme 'https'":
      - cell "wsgi.url_scheme"
      - cell "'https'"
    - row "wsgi.version (1, 0)":
      - cell "wsgi.version"
      - cell "(1, 0)"
- heading "Settings" [level=3]
- heading "Using settings module automation_exercise.settings" [level=4]:
  - text: Using settings module
  - code: automation_exercise.settings
- table:
  - rowgroup:
    - row "Setting Value":
      - columnheader "Setting"
      - columnheader "Value"
  - rowgroup:
    - 'row "ABSOLUTE_URL_OVERRIDES {}"':
      - cell "ABSOLUTE_URL_OVERRIDES"
      - 'cell "{}"'
    - row "ADMINS []":
      - cell "ADMINS"
      - cell "[]"
    - row "ALLOWED_HOSTS ['*']":
      - cell "ALLOWED_HOSTS"
      - cell "['*']"
    - row "APPEND_SLASH True":
      - cell "APPEND_SLASH"
      - cell "True"
    - row "AUTHENTICATION_BACKENDS ['django.contrib.auth.backends.ModelBackend']":
      - cell "AUTHENTICATION_BACKENDS"
      - cell "['django.contrib.auth.backends.ModelBackend']"
    - row "AUTH_PASSWORD_VALIDATORS '********************'":
      - cell "AUTH_PASSWORD_VALIDATORS"
      - cell "'********************'"
    - row "AUTH_USER_MODEL 'auth.User'":
      - cell "AUTH_USER_MODEL"
      - cell "'auth.User'"
    - row "BASE_DIR PosixPath('/home/duhds4uw5648/automation_exercise')":
      - cell "BASE_DIR"
      - cell "PosixPath('/home/duhds4uw5648/automation_exercise')"
    - 'row "CACHES {''default'': {''BACKEND'': ''django.core.cache.backends.locmem.LocMemCache''}}"':
      - cell "CACHES"
      - 'cell "{''default'': {''BACKEND'': ''django.core.cache.backends.locmem.LocMemCache''}}"'
    - row "CACHE_MIDDLEWARE_ALIAS 'default'":
      - cell "CACHE_MIDDLEWARE_ALIAS"
      - cell "'default'"
    - row "CACHE_MIDDLEWARE_KEY_PREFIX '********************'":
      - cell "CACHE_MIDDLEWARE_KEY_PREFIX"
      - cell "'********************'"
    - row "CACHE_MIDDLEWARE_SECONDS 600":
      - cell "CACHE_MIDDLEWARE_SECONDS"
      - cell "600"
    - row "CSRF_COOKIE_AGE 31449600":
      - cell "CSRF_COOKIE_AGE"
      - cell "31449600"
    - row "CSRF_COOKIE_DOMAIN None":
      - cell "CSRF_COOKIE_DOMAIN"
      - cell "None"
    - row "CSRF_COOKIE_HTTPONLY False":
      - cell "CSRF_COOKIE_HTTPONLY"
      - cell "False"
    - row "CSRF_COOKIE_NAME 'csrftoken'":
      - cell "CSRF_COOKIE_NAME"
      - cell "'csrftoken'"
    - row "CSRF_COOKIE_PATH '/'":
      - cell "CSRF_COOKIE_PATH"
      - cell "'/'"
    - row "CSRF_COOKIE_SAMESITE 'Lax'":
      - cell "CSRF_COOKIE_SAMESITE"
      - cell "'Lax'"
    - row "CSRF_COOKIE_SECURE False":
      - cell "CSRF_COOKIE_SECURE"
      - cell "False"
    - row "CSRF_FAILURE_VIEW 'django.views.csrf.csrf_failure'":
      - cell "CSRF_FAILURE_VIEW"
      - cell "'django.views.csrf.csrf_failure'"
    - row "CSRF_HEADER_NAME 'HTTP_X_CSRFTOKEN'":
      - cell "CSRF_HEADER_NAME"
      - cell "'HTTP_X_CSRFTOKEN'"
    - row "CSRF_TRUSTED_ORIGINS []":
      - cell "CSRF_TRUSTED_ORIGINS"
      - cell "[]"
    - row "CSRF_USE_SESSIONS False":
      - cell "CSRF_USE_SESSIONS"
      - cell "False"
    - 'row "DATABASES {''default'': {''ATOMIC_REQUESTS'': False, ''AUTOCOMMIT'': True, ''CONN_MAX_AGE'': 0, ''ENGINE'': ''django.db.backends.sqlite3'', ''HOST'': '''', ''NAME'': PosixPath(''/home/duhds4uw5648/automation_exercise/db.sqlite3''), ''OPTIONS'': {}, ''PASSWORD'': ''********************'', ''PORT'': '''', ''TEST'': {''CHARSET'': None, ''COLLATION'': None, ''MIGRATE'': True, ''MIRROR'': None, ''NAME'': None}, ''TIME_ZONE'': None, ''USER'': ''''}}"':
      - cell "DATABASES"
      - 'cell "{''default'': {''ATOMIC_REQUESTS'': False, ''AUTOCOMMIT'': True, ''CONN_MAX_AGE'': 0, ''ENGINE'': ''django.db.backends.sqlite3'', ''HOST'': '''', ''NAME'': PosixPath(''/home/duhds4uw5648/automation_exercise/db.sqlite3''), ''OPTIONS'': {}, ''PASSWORD'': ''********************'', ''PORT'': '''', ''TEST'': {''CHARSET'': None, ''COLLATION'': None, ''MIGRATE'': True, ''MIRROR'': None, ''NAME'': None}, ''TIME_ZONE'': None, ''USER'': ''''}}"'
    - row "DATABASE_ROUTERS []":
      - cell "DATABASE_ROUTERS"
      - cell "[]"
    - row "DATA_UPLOAD_MAX_MEMORY_SIZE 2621440":
      - cell "DATA_UPLOAD_MAX_MEMORY_SIZE"
      - cell "2621440"
    - row "DATA_UPLOAD_MAX_NUMBER_FIELDS 1000":
      - cell "DATA_UPLOAD_MAX_NUMBER_FIELDS"
      - cell "1000"
    - row "DATETIME_FORMAT 'N j, Y, P'":
      - cell "DATETIME_FORMAT"
      - cell "'N j, Y, P'"
    - row "DATETIME_INPUT_FORMATS ['%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M:%S.%f', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M:%S', '%m/%d/%Y %H:%M:%S.%f', '%m/%d/%Y %H:%M', '%m/%d/%y %H:%M:%S', '%m/%d/%y %H:%M:%S.%f', '%m/%d/%y %H:%M']":
      - cell "DATETIME_INPUT_FORMATS"
      - cell "['%Y-%m-%d %H:%M:%S', '%Y-%m-%d %H:%M:%S.%f', '%Y-%m-%d %H:%M', '%m/%d/%Y %H:%M:%S', '%m/%d/%Y %H:%M:%S.%f', '%m/%d/%Y %H:%M', '%m/%d/%y %H:%M:%S', '%m/%d/%y %H:%M:%S.%f', '%m/%d/%y %H:%M']"
    - row "DATE_FORMAT 'N j, Y'":
      - cell "DATE_FORMAT"
      - cell "'N j, Y'"
    - row "DATE_INPUT_FORMATS ['%Y-%m-%d', '%m/%d/%Y', '%m/%d/%y', '%b %d %Y', '%b %d, %Y', '%d %b %Y', '%d %b, %Y', '%B %d %Y', '%B %d, %Y', '%d %B %Y', '%d %B, %Y']":
      - cell "DATE_INPUT_FORMATS"
      - cell "['%Y-%m-%d', '%m/%d/%Y', '%m/%d/%y', '%b %d %Y', '%b %d, %Y', '%d %b %Y', '%d %b, %Y', '%B %d %Y', '%B %d, %Y', '%d %B %Y', '%d %B, %Y']"
    - row "DEBUG True":
      - cell "DEBUG"
      - cell "True"
    - row "DEBUG_PROPAGATE_EXCEPTIONS False":
      - cell "DEBUG_PROPAGATE_EXCEPTIONS"
      - cell "False"
    - row "DECIMAL_SEPARATOR '.'":
      - cell "DECIMAL_SEPARATOR"
      - cell "'.'"
    - row "DEFAULT_AUTO_FIELD 'django.db.models.BigAutoField'":
      - cell "DEFAULT_AUTO_FIELD"
      - cell "'django.db.models.BigAutoField'"
    - row "DEFAULT_CHARSET 'utf-8'":
      - cell "DEFAULT_CHARSET"
      - cell "'utf-8'"
    - row "DEFAULT_EXCEPTION_REPORTER 'django.views.debug.ExceptionReporter'":
      - cell "DEFAULT_EXCEPTION_REPORTER"
      - cell "'django.views.debug.ExceptionReporter'"
    - row "DEFAULT_EXCEPTION_REPORTER_FILTER 'django.views.debug.SafeExceptionReporterFilter'":
      - cell "DEFAULT_EXCEPTION_REPORTER_FILTER"
      - cell "'django.views.debug.SafeExceptionReporterFilter'"
    - row "DEFAULT_FILE_STORAGE 'django.core.files.storage.FileSystemStorage'":
      - cell "DEFAULT_FILE_STORAGE"
      - cell "'django.core.files.storage.FileSystemStorage'"
    - row "DEFAULT_FROM_EMAIL 'webmaster@localhost'":
      - cell "DEFAULT_FROM_EMAIL"
      - cell "'webmaster@localhost'"
    - row "DEFAULT_HASHING_ALGORITHM 'sha256'":
      - cell "DEFAULT_HASHING_ALGORITHM"
      - cell "'sha256'"
    - row "DEFAULT_INDEX_TABLESPACE ''":
      - cell "DEFAULT_INDEX_TABLESPACE"
      - cell "''"
    - row "DEFAULT_TABLESPACE ''":
      - cell "DEFAULT_TABLESPACE"
      - cell "''"
    - row "DISALLOWED_USER_AGENTS []":
      - cell "DISALLOWED_USER_AGENTS"
      - cell "[]"
    - row "EMAIL_BACKEND 'django.core.mail.backends.smtp.EmailBackend'":
      - cell "EMAIL_BACKEND"
      - cell "'django.core.mail.backends.smtp.EmailBackend'"
    - row "EMAIL_HOST 'localhost'":
      - cell "EMAIL_HOST"
      - cell "'localhost'"
    - row "EMAIL_HOST_PASSWORD '********************'":
      - cell "EMAIL_HOST_PASSWORD"
      - cell "'********************'"
    - row "EMAIL_HOST_USER ''":
      - cell "EMAIL_HOST_USER"
      - cell "''"
    - row "EMAIL_PORT 25":
      - cell "EMAIL_PORT"
      - cell "25"
    - row "EMAIL_SSL_CERTFILE None":
      - cell "EMAIL_SSL_CERTFILE"
      - cell "None"
    - row "EMAIL_SSL_KEYFILE '********************'":
      - cell "EMAIL_SSL_KEYFILE"
      - cell "'********************'"
    - row "EMAIL_SUBJECT_PREFIX '[Django] '":
      - cell "EMAIL_SUBJECT_PREFIX"
      - cell "'[Django] '"
    - row "EMAIL_TIMEOUT None":
      - cell "EMAIL_TIMEOUT"
      - cell "None"
    - row "EMAIL_USE_LOCALTIME False":
      - cell "EMAIL_USE_LOCALTIME"
      - cell "False"
    - row "EMAIL_USE_SSL False":
      - cell "EMAIL_USE_SSL"
      - cell "False"
    - row "EMAIL_USE_TLS False":
      - cell "EMAIL_USE_TLS"
      - cell "False"
    - row "FILE_UPLOAD_DIRECTORY_PERMISSIONS None":
      - cell "FILE_UPLOAD_DIRECTORY_PERMISSIONS"
      - cell "None"
    - row "FILE_UPLOAD_HANDLERS ['django.core.files.uploadhandler.MemoryFileUploadHandler', 'django.core.files.uploadhandler.TemporaryFileUploadHandler']":
      - cell "FILE_UPLOAD_HANDLERS"
      - cell "['django.core.files.uploadhandler.MemoryFileUploadHandler', 'django.core.files.uploadhandler.TemporaryFileUploadHandler']"
    - row "FILE_UPLOAD_MAX_MEMORY_SIZE 2621440":
      - cell "FILE_UPLOAD_MAX_MEMORY_SIZE"
      - cell "2621440"
    - row "FILE_UPLOAD_PERMISSIONS 420":
      - cell "FILE_UPLOAD_PERMISSIONS"
      - cell "420"
    - row "FILE_UPLOAD_TEMP_DIR None":
      - cell "FILE_UPLOAD_TEMP_DIR"
      - cell "None"
    - row "FIRST_DAY_OF_WEEK 0":
      - cell "FIRST_DAY_OF_WEEK"
      - cell "0"
    - row "FIXTURE_DIRS []":
      - cell "FIXTURE_DIRS"
      - cell "[]"
    - row "FORCE_SCRIPT_NAME None":
      - cell "FORCE_SCRIPT_NAME"
      - cell "None"
    - row "FORMAT_MODULE_PATH None":
      - cell "FORMAT_MODULE_PATH"
      - cell "None"
    - row "FORM_RENDERER 'django.forms.renderers.DjangoTemplates'":
      - cell "FORM_RENDERER"
      - cell "'django.forms.renderers.DjangoTemplates'"
    - row "IGNORABLE_404_URLS []":
      - cell "IGNORABLE_404_URLS"
      - cell "[]"
    - row "INSTALLED_APPS ['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles', 'website', 'apis', 'rest_framework']":
      - cell "INSTALLED_APPS"
      - cell "['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes', 'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles', 'website', 'apis', 'rest_framework']"
    - row "INTERNAL_IPS []":
      - cell "INTERNAL_IPS"
      - cell "[]"
    - row:
      - cell "LANGUAGES"
      - cell
    - row "LANGUAGES_BIDI ['he', 'ar', 'ar-dz', 'fa', 'ur']":
      - cell "LANGUAGES_BIDI"
      - cell "['he', 'ar', 'ar-dz', 'fa', 'ur']"
    - row "LANGUAGE_CODE 'en-us'":
      - cell "LANGUAGE_CODE"
      - cell "'en-us'"
    - row "LANGUAGE_COOKIE_AGE None":
      - cell "LANGUAGE_COOKIE_AGE"
      - cell "None"
    - row "LANGUAGE_COOKIE_DOMAIN None":
      - cell "LANGUAGE_COOKIE_DOMAIN"
      - cell "None"
    - row "LANGUAGE_COOKIE_HTTPONLY False":
      - cell "LANGUAGE_COOKIE_HTTPONLY"
      - cell "False"
    - row "LANGUAGE_COOKIE_NAME 'django_language'":
      - cell "LANGUAGE_COOKIE_NAME"
      - cell "'django_language'"
    - row "LANGUAGE_COOKIE_PATH '/'":
      - cell "LANGUAGE_COOKIE_PATH"
      - cell "'/'"
    - row "LANGUAGE_COOKIE_SAMESITE None":
      - cell "LANGUAGE_COOKIE_SAMESITE"
      - cell "None"
    - row "LANGUAGE_COOKIE_SECURE False":
      - cell "LANGUAGE_COOKIE_SECURE"
      - cell "False"
    - row "LOCALE_PATHS []":
      - cell "LOCALE_PATHS"
      - cell "[]"
    - 'row "LOGGING {}"':
      - cell "LOGGING"
      - 'cell "{}"'
    - row "LOGGING_CONFIG 'logging.config.dictConfig'":
      - cell "LOGGING_CONFIG"
      - cell "'logging.config.dictConfig'"
    - row "LOGIN_REDIRECT_URL '/accounts/profile/'":
      - cell "LOGIN_REDIRECT_URL"
      - cell "'/accounts/profile/'"
    - row "LOGIN_URL '/accounts/login/'":
      - cell "LOGIN_URL"
      - cell "'/accounts/login/'"
    - row "LOGOUT_REDIRECT_URL None":
      - cell "LOGOUT_REDIRECT_URL"
      - cell "None"
    - row "MANAGERS []":
      - cell "MANAGERS"
      - cell "[]"
    - row "MEDIA_ROOT ''":
      - cell "MEDIA_ROOT"
      - cell "''"
    - row "MEDIA_URL '/'":
      - cell "MEDIA_URL"
      - cell "'/'"
    - row "MESSAGE_STORAGE 'django.contrib.messages.storage.fallback.FallbackStorage'":
      - cell "MESSAGE_STORAGE"
      - cell "'django.contrib.messages.storage.fallback.FallbackStorage'"
    - row "MIDDLEWARE ['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.contrib.messages.middleware.MessageMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']":
      - cell "MIDDLEWARE"
      - cell "['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.contrib.messages.middleware.MessageMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']"
    - 'row "MIGRATION_MODULES {}"':
      - cell "MIGRATION_MODULES"
      - 'cell "{}"'
    - row "MONTH_DAY_FORMAT 'F j'":
      - cell "MONTH_DAY_FORMAT"
      - cell "'F j'"
    - row "NUMBER_GROUPING 0":
      - cell "NUMBER_GROUPING"
      - cell "0"
    - row "PASSWORD_HASHERS '********************'":
      - cell "PASSWORD_HASHERS"
      - cell "'********************'"
    - row "PASSWORD_RESET_TIMEOUT '********************'":
      - cell "PASSWORD_RESET_TIMEOUT"
      - cell "'********************'"
    - row "PASSWORD_RESET_TIMEOUT_DAYS '********************'":
      - cell "PASSWORD_RESET_TIMEOUT_DAYS"
      - cell "'********************'"
    - row "PREPEND_WWW False":
      - cell "PREPEND_WWW"
      - cell "False"
    - row "ROOT_URLCONF 'automation_exercise.urls'":
      - cell "ROOT_URLCONF"
      - cell "'automation_exercise.urls'"
    - row "SECRET_KEY '********************'":
      - cell "SECRET_KEY"
      - cell "'********************'"
    - row "SECURE_BROWSER_XSS_FILTER False":
      - cell "SECURE_BROWSER_XSS_FILTER"
      - cell "False"
    - row "SECURE_CONTENT_TYPE_NOSNIFF True":
      - cell "SECURE_CONTENT_TYPE_NOSNIFF"
      - cell "True"
    - row "SECURE_HSTS_INCLUDE_SUBDOMAINS False":
      - cell "SECURE_HSTS_INCLUDE_SUBDOMAINS"
      - cell "False"
    - row "SECURE_HSTS_PRELOAD False":
      - cell "SECURE_HSTS_PRELOAD"
      - cell "False"
    - row "SECURE_HSTS_SECONDS 0":
      - cell "SECURE_HSTS_SECONDS"
      - cell "0"
    - row "SECURE_PROXY_SSL_HEADER None":
      - cell "SECURE_PROXY_SSL_HEADER"
      - cell "None"
    - row "SECURE_REDIRECT_EXEMPT []":
      - cell "SECURE_REDIRECT_EXEMPT"
      - cell "[]"
    - row "SECURE_REFERRER_POLICY 'same-origin'":
      - cell "SECURE_REFERRER_POLICY"
      - cell "'same-origin'"
    - row "SECURE_SSL_HOST None":
      - cell "SECURE_SSL_HOST"
      - cell "None"
    - row "SECURE_SSL_REDIRECT False":
      - cell "SECURE_SSL_REDIRECT"
      - cell "False"
    - row "SERVER_EMAIL 'root@localhost'":
      - cell "SERVER_EMAIL"
      - cell "'root@localhost'"
    - row "SESSION_CACHE_ALIAS 'default'":
      - cell "SESSION_CACHE_ALIAS"
      - cell "'default'"
    - row "SESSION_COOKIE_AGE 1209600":
      - cell "SESSION_COOKIE_AGE"
      - cell "1209600"
    - row "SESSION_COOKIE_DOMAIN None":
      - cell "SESSION_COOKIE_DOMAIN"
      - cell "None"
    - row "SESSION_COOKIE_HTTPONLY True":
      - cell "SESSION_COOKIE_HTTPONLY"
      - cell "True"
    - row "SESSION_COOKIE_NAME 'sessionid'":
      - cell "SESSION_COOKIE_NAME"
      - cell "'sessionid'"
    - row "SESSION_COOKIE_PATH '/'":
      - cell "SESSION_COOKIE_PATH"
      - cell "'/'"
    - row "SESSION_COOKIE_SAMESITE 'Lax'":
      - cell "SESSION_COOKIE_SAMESITE"
      - cell "'Lax'"
    - row "SESSION_COOKIE_SECURE False":
      - cell "SESSION_COOKIE_SECURE"
      - cell "False"
    - row "SESSION_ENGINE 'django.contrib.sessions.backends.db'":
      - cell "SESSION_ENGINE"
      - cell "'django.contrib.sessions.backends.db'"
    - row "SESSION_EXPIRE_AT_BROWSER_CLOSE False":
      - cell "SESSION_EXPIRE_AT_BROWSER_CLOSE"
      - cell "False"
    - row "SESSION_FILE_PATH None":
      - cell "SESSION_FILE_PATH"
      - cell "None"
    - row "SESSION_SAVE_EVERY_REQUEST False":
      - cell "SESSION_SAVE_EVERY_REQUEST"
      - cell "False"
    - row "SESSION_SERIALIZER 'django.contrib.sessions.serializers.JSONSerializer'":
      - cell "SESSION_SERIALIZER"
      - cell "'django.contrib.sessions.serializers.JSONSerializer'"
    - row "SETTINGS_MODULE 'automation_exercise.settings'":
      - cell "SETTINGS_MODULE"
      - cell "'automation_exercise.settings'"
    - row "SHORT_DATETIME_FORMAT 'm/d/Y P'":
      - cell "SHORT_DATETIME_FORMAT"
      - cell "'m/d/Y P'"
    - row "SHORT_DATE_FORMAT 'm/d/Y'":
      - cell "SHORT_DATE_FORMAT"
      - cell "'m/d/Y'"
    - row "SIGNING_BACKEND 'django.core.signing.TimestampSigner'":
      - cell "SIGNING_BACKEND"
      - cell "'django.core.signing.TimestampSigner'"
    - row "SILENCED_SYSTEM_CHECKS []":
      - cell "SILENCED_SYSTEM_CHECKS"
      - cell "[]"
    - row "STATICFILES_DIRS []":
      - cell "STATICFILES_DIRS"
      - cell "[]"
    - row "STATICFILES_FINDERS ['django.contrib.staticfiles.finders.FileSystemFinder', 'django.contrib.staticfiles.finders.AppDirectoriesFinder']":
      - cell "STATICFILES_FINDERS"
      - cell "['django.contrib.staticfiles.finders.FileSystemFinder', 'django.contrib.staticfiles.finders.AppDirectoriesFinder']"
    - row "STATICFILES_STORAGE 'django.contrib.staticfiles.storage.StaticFilesStorage'":
      - cell "STATICFILES_STORAGE"
      - cell "'django.contrib.staticfiles.storage.StaticFilesStorage'"
    - row "STATIC_ROOT '/home/duhds4uw5648/automation_exercise/static'":
      - cell "STATIC_ROOT"
      - cell "'/home/duhds4uw5648/automation_exercise/static'"
    - row "STATIC_URL '/static/'":
      - cell "STATIC_URL"
      - cell "'/static/'"
    - 'row "TEMPLATES [{''APP_DIRS'': True, ''BACKEND'': ''django.template.backends.django.DjangoTemplates'', ''DIRS'': [], ''OPTIONS'': {''context_processors'': [''django.template.context_processors.debug'', ''django.template.context_processors.request'', ''django.contrib.auth.context_processors.auth'', ''django.contrib.messages.context_processors.messages'']}}]"':
      - cell "TEMPLATES"
      - 'cell "[{''APP_DIRS'': True, ''BACKEND'': ''django.template.backends.django.DjangoTemplates'', ''DIRS'': [], ''OPTIONS'': {''context_processors'': [''django.template.context_processors.debug'', ''django.template.context_processors.request'', ''django.contrib.auth.context_processors.auth'', ''django.contrib.messages.context_processors.messages'']}}]"'
    - row "TEST_NON_SERIALIZED_APPS []":
      - cell "TEST_NON_SERIALIZED_APPS"
      - cell "[]"
    - row "TEST_RUNNER 'django.test.runner.DiscoverRunner'":
      - cell "TEST_RUNNER"
      - cell "'django.test.runner.DiscoverRunner'"
    - row "THOUSAND_SEPARATOR ','":
      - cell "THOUSAND_SEPARATOR"
      - cell "','"
    - row "TIME_FORMAT 'P'":
      - cell "TIME_FORMAT"
      - cell "'P'"
    - row "TIME_INPUT_FORMATS ['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']":
      - cell "TIME_INPUT_FORMATS"
      - cell "['%H:%M:%S', '%H:%M:%S.%f', '%H:%M']"
    - row "TIME_ZONE 'Asia/Kolkata'":
      - cell "TIME_ZONE"
      - cell "'Asia/Kolkata'"
    - row "USE_I18N True":
      - cell "USE_I18N"
      - cell "True"
    - row "USE_L10N True":
      - cell "USE_L10N"
      - cell "True"
    - row "USE_THOUSAND_SEPARATOR False":
      - cell "USE_THOUSAND_SEPARATOR"
      - cell "False"
    - row "USE_TZ True":
      - cell "USE_TZ"
      - cell "True"
    - row "USE_X_FORWARDED_HOST False":
      - cell "USE_X_FORWARDED_HOST"
      - cell "False"
    - row "USE_X_FORWARDED_PORT False":
      - cell "USE_X_FORWARDED_PORT"
      - cell "False"
    - row "WSGI_APPLICATION 'automation_exercise.wsgi.application'":
      - cell "WSGI_APPLICATION"
      - cell "'automation_exercise.wsgi.application'"
    - row "X_FRAME_OPTIONS 'DENY'":
      - cell "X_FRAME_OPTIONS"
      - cell "'DENY'"
    - row "YEAR_MONTH_FORMAT 'F Y'":
      - cell "YEAR_MONTH_FORMAT"
      - cell "'F Y'"
- paragraph:
  - text: You’re seeing this error because you have
  - code: DEBUG = True
  - text: in your Django settings file. Change that to
  - code: "False"
  - text: ", and Django will display a standard page generated by the handler for this status code."
```

# Test source

```ts
  1  | import { test as base, expect, Page, request } from '@playwright/test';
  2  | 
  3  | import { generateUser } from '../utils/generateUser';
  4  | import { ShopUser } from '../types/ShopUser';
  5  | 
  6  | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  7  | import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
  8  | import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';
  9  | import { ShopApiClient } from '../utils/shopApiClient';
  10 | 
  11 | type AuthFixture = {
  12 |   authenticatedShopPage: Page;
  13 |   user: ShopUser;
  14 |   shopApiClient: ShopApiClient;
  15 | };
  16 | 
  17 | export const test = base.extend<AuthFixture>({
  18 |   user: async ({}, use) => {
  19 |     await use(generateUser());
  20 |   },
  21 |    shopApiClient: async ({ request }, use) => {
  22 |     const client = new ShopApiClient(request);
  23 |     await use(client);
  24 |   },
  25 | 
  26 |   authenticatedShopPage: async ({ page, user }, use) => {
  27 |     const homePage = new ShopHomePage(page);
  28 |     const signupLoginPage = new SignupLoginPage(page);
  29 |     const accountCreationPage = new AccountCreationPage(page);
  30 | 
  31 |     // 1. Go to app
  32 |     await homePage.goto('/');
  33 |     await homePage.openSignupLogin();
  34 | 
  35 |     // 2. Signup
  36 |     await signupLoginPage.nameInput.waitFor({ state: 'visible', timeout: 15000 });
  37 | 
  38 | await signupLoginPage.signup(user.name, user.email);
  39 | 
  40 |     // 3. WAIT FOR FORM READY (NO URL ASSERTIONS)
  41 |     await accountCreationPage.password.waitFor({ state: 'visible', timeout: 20000 });
  42 | 
  43 |     // 4. Fill account
  44 |     await accountCreationPage.fillAccount({
  45 |       password: user.password,
  46 |       firstName: user.firstName,
  47 |       lastName: user.lastName,
  48 |       address: user.address,
  49 |       country: user.country,
  50 |       state: user.state,
  51 |       city: user.city,
  52 |       zip: user.zip,
  53 |       mobile: user.mobile,
  54 |     });
  55 | 
  56 |     // 5. Submit
  57 |    await accountCreationPage.submit();
  58 | 
  59 | // WAIT FOR NAVIGATION OR STABLE DOM CHANGE (NOT TEXT)
  60 | await page.waitForLoadState('domcontentloaded');
  61 | 
  62 | // fallback stability check
  63 | await page.waitForTimeout(1000);
> 64 | await expect(page.locator('body')).toContainText('Logged in as', {
     |                                    ^ Error: expect(locator).toContainText(expected) failed
  65 |   timeout: 20000,
  66 | });
  67 | 
  68 |     // 7. CLEANUP (API safe)
  69 |     try {
  70 |       const apiContext = await request.newContext({
  71 |         baseURL: 'https://automationexercise.com',
  72 |       });
  73 | 
  74 |       const apiClient = new ShopApiClient(apiContext);
  75 |       await apiClient.deleteAccount(user.email, user.password);
  76 | 
  77 |       await apiContext.dispose();
  78 |     } catch (err) {
  79 |       console.warn('Cleanup failed:', err);
  80 |     }
  81 |   },
  82 | });
  83 | 
  84 | export { expect } from '@playwright/test';
```